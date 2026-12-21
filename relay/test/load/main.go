// Command load measures the relay under a fixed load: idle sockets that only
// answer the heartbeat, plus links that relay frames in both directions. It
// starts the relay binary itself, so it can report the relay's memory and CPU.
//
//	go build -o bin/godbot-relay ./cmd/godbot-relay
//	go run ./test/load -idle 1000 -links 100 -duration 60s
package main

import (
	"bufio"
	"context"
	"crypto/ecdh"
	"crypto/rand"
	"encoding/base64"
	"encoding/binary"
	"encoding/json"
	"flag"
	"fmt"
	"os"
	"os/exec"
	"regexp"
	"runtime"
	"sort"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"syscall"
	"time"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/identity"
)

var (
	bin      = flag.String("bin", "bin/godbot-relay", "relay binary")
	idle     = flag.Int("idle", 1000, "idle sockets")
	links    = flag.Int("links", 100, "links relaying in both directions")
	duration = flag.Duration("duration", 60*time.Second, "how long the links relay")
	rate     = flag.Int("rate", 20, "relay frames per second per direction per link")
	size     = flag.Int("size", 8192, "ciphertext characters per relay frame")
)

type device struct{ id, key, token string }

func newDevice() device {
	priv, err := ecdh.X25519().GenerateKey(rand.Reader)
	must(err)
	key := identity.ToBase64URL(priv.PublicKey().Bytes())
	id, err := identity.DeviceIDFor(key)
	must(err)
	tok := make([]byte, 32)
	_, _ = rand.Read(tok)
	return device{id, key, identity.ToBase64URL(tok)}
}

func must(err error) {
	if err != nil {
		fmt.Fprintln(os.Stderr, "load:", err)
		os.Exit(1)
	}
}

var seq atomic.Int64

func frameJSON(typ string, payload any) []byte {
	b, _ := json.Marshal(map[string]any{"v": 1, "id": strconv.FormatInt(seq.Add(1), 36), "type": typ, "timestamp": time.Now().UnixMilli(), "payload": payload})
	return b
}

type conn struct {
	ws  *websocket.Conn
	wmu sync.Mutex
}

func (c *conn) send(b []byte) error {
	c.wmu.Lock()
	defer c.wmu.Unlock()
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	return c.ws.Write(ctx, websocket.MessageText, b)
}

type frame struct {
	Type    string         `json:"type"`
	Payload map[string]any `json:"payload"`
}

func (c *conn) read() (frame, []byte, error) {
	_, b, err := c.ws.Read(context.Background())
	if err != nil {
		return frame{}, nil, err
	}
	var f frame
	_ = json.Unmarshal(b, &f)
	return f, b, nil
}

// readUntil reads frames, answering pings, until one of the type arrives.
func (c *conn) readUntil(typ string) frame {
	for {
		f, raw, err := c.read()
		must(err)
		if f.Type == "ping" {
			_ = c.send(frameJSON("pong", map[string]any{"nonce": f.Payload["nonce"]}))
			continue
		}
		if f.Type != typ {
			must(fmt.Errorf("want %s, got %s", typ, raw))
		}
		return f
	}
}

func dial(url string, d device, role string) *conn {
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	ws, _, err := websocket.Dial(ctx, url, nil)
	must(err)
	ws.SetReadLimit(2 << 20)
	c := &conn{ws: ws}
	must(c.send(frameJSON("hello", map[string]any{"role": role, "deviceId": d.id, "identityKey": d.key, "accessToken": d.token, "protocols": []int{1}, "capabilities": []string{"transport.relay"}})))
	c.readUntil("hello.ack")
	return c
}

type stats struct {
	sent, received, bytes atomic.Int64
	mu                    sync.Mutex
	latencies             []time.Duration
}

func main() {
	flag.Parse()
	cmd := exec.Command(*bin)
	cmd.Env = append(os.Environ(),
		"GODBOT_RELAY_HOST=127.0.0.1", "GODBOT_RELAY_PORT=0",
		"GODBOT_RELAY_MAX_SOCKETS=100000", "GODBOT_RELAY_MAX_SOCKETS_PER_ADDRESS=100000",
		"GODBOT_RELAY_MAX_NEW_DEVICES_PER_HOUR=100000", "GODBOT_RELAY_MAX_BYTES_PER_HOUR=1000000000000",
		"GODBOT_RELAY_MAX_LINKS=100000")
	stdout, err := cmd.StdoutPipe()
	must(err)
	cmd.Stderr = nil
	must(cmd.Start())
	line, err := bufio.NewReader(stdout).ReadString('\n')
	must(err)
	m := regexp.MustCompile(`listening on (ws://\S+)`).FindStringSubmatch(line)
	if m == nil {
		must(fmt.Errorf("startup line %q", line))
	}
	url := m[1]
	pid := cmd.Process.Pid
	fmt.Printf("relay pid %d at %s\n", pid, url)

	var rssMax, rssLast int64
	var cpuSamples []float64
	stopSampling := make(chan struct{})
	sampled := make(chan struct{})
	go func() {
		defer close(sampled)
		t := time.NewTicker(time.Second)
		defer t.Stop()
		for {
			select {
			case <-stopSampling:
				return
			case <-t.C:
				out, err := exec.Command("ps", "-o", "rss=,%cpu=", "-p", strconv.Itoa(pid)).Output()
				if err != nil {
					continue
				}
				fields := strings.Fields(string(out))
				if len(fields) == 2 {
					rss, _ := strconv.ParseInt(fields[0], 10, 64)
					cpu, _ := strconv.ParseFloat(fields[1], 64)
					rssLast = rss * 1024
					if rssLast > rssMax {
						rssMax = rssLast
					}
					cpuSamples = append(cpuSamples, cpu)
				}
			}
		}
	}()

	start := time.Now()
	var wg sync.WaitGroup
	sem := make(chan struct{}, 64)
	idleConns := make([]*conn, *idle)
	for i := range idleConns {
		wg.Add(1)
		sem <- struct{}{}
		go func(i int) {
			defer wg.Done()
			defer func() { <-sem }()
			c := dial(url, newDevice(), "client")
			idleConns[i] = c
			go func() {
				for {
					f, _, err := c.read()
					if err != nil {
						return
					}
					if f.Type == "ping" {
						_ = c.send(frameJSON("pong", map[string]any{"nonce": f.Payload["nonce"]}))
					}
				}
			}()
		}(i)
	}
	wg.Wait()
	fmt.Printf("%d idle sockets up in %s\n", *idle, time.Since(start).Round(time.Millisecond))

	type pair struct {
		host, phone       *conn
		hostDev, phoneDev device
		id                string
	}
	pairs := make([]*pair, *links)
	for i := range pairs {
		wg.Add(1)
		sem <- struct{}{}
		go func(i int) {
			defer wg.Done()
			defer func() { <-sem }()
			p := &pair{hostDev: newDevice(), phoneDev: newDevice()}
			p.host = dial(url, p.hostDev, "host")
			p.phone = dial(url, p.phoneDev, "client")
			must(p.phone.send(frameJSON("connect.request", map[string]any{"hostDeviceId": p.hostDev.id})))
			p.id = p.host.readUntil("connect.incoming").Payload["connectionId"].(string)
			must(p.host.send(frameJSON("connect.accepted", map[string]any{"connectionId": p.id})))
			p.phone.readUntil("connect.accepted")
			must(p.phone.send(frameJSON("secure.handshake", map[string]any{"connectionId": p.id, "targetDeviceId": p.hostDev.id, "step": 1, "data": "aGk"})))
			p.host.readUntil("secure.handshake")
			must(p.host.send(frameJSON("secure.handshake", map[string]any{"connectionId": p.id, "targetDeviceId": p.phoneDev.id, "step": 2, "data": "aGk"})))
			p.phone.readUntil("secure.handshake")
			pairs[i] = p
		}(i)
	}
	wg.Wait()
	fmt.Printf("%d links ready\n", *links)
	time.Sleep(2 * time.Second)
	idleRSS := rssLast

	var st stats
	ctx, cancel := context.WithTimeout(context.Background(), *duration)
	defer cancel()
	pad := strings.Repeat("A", *size)
	sender := func(c *conn, id, target string) {
		defer wg.Done()
		t := time.NewTicker(time.Second / time.Duration(*rate))
		defer t.Stop()
		counter := 0
		for {
			select {
			case <-ctx.Done():
				return
			case <-t.C:
				var ts [8]byte
				binary.BigEndian.PutUint64(ts[:], uint64(time.Now().UnixNano()))
				stamp := base64.RawURLEncoding.EncodeToString(ts[:])
				ct := stamp + pad[len(stamp):]
				if err := c.send(frameJSON("relay", map[string]any{"connectionId": id, "targetDeviceId": target, "counter": counter, "ciphertext": ct})); err != nil {
					return
				}
				counter++
				st.sent.Add(1)
			}
		}
	}
	receiver := func(c *conn) {
		for {
			f, raw, err := c.read()
			if err != nil {
				return
			}
			switch f.Type {
			case "ping":
				_ = c.send(frameJSON("pong", map[string]any{"nonce": f.Payload["nonce"]}))
			case "relay":
				ct, _ := f.Payload["ciphertext"].(string)
				if b, err := base64.RawURLEncoding.DecodeString(ct[:11]); err == nil && len(b) == 8 {
					lat := time.Since(time.Unix(0, int64(binary.BigEndian.Uint64(b))))
					st.mu.Lock()
					st.latencies = append(st.latencies, lat)
					st.mu.Unlock()
				}
				st.received.Add(1)
				st.bytes.Add(int64(len(raw)))
			case "error":
				fmt.Printf("error frame: %s\n", raw)
			}
		}
	}
	for _, p := range pairs {
		go receiver(p.host)
		go receiver(p.phone)
	}
	relayStart := time.Now()
	for _, p := range pairs {
		wg.Add(2)
		go sender(p.phone, p.id, p.hostDev.id)
		go sender(p.host, p.id, p.phoneDev.id)
	}
	wg.Wait()
	time.Sleep(time.Second)
	elapsed := time.Since(relayStart) - time.Second
	close(stopSampling)
	<-sampled

	must(cmd.Process.Signal(syscall.SIGTERM))
	_ = cmd.Wait()
	var userCPU, sysCPU time.Duration
	var maxRSS int64
	if ru, ok := cmd.ProcessState.SysUsage().(*syscall.Rusage); ok {
		userCPU = time.Duration(ru.Utime.Nano())
		sysCPU = time.Duration(ru.Stime.Nano())
		maxRSS = ru.Maxrss
		if runtime.GOOS == "linux" {
			maxRSS *= 1024
		}
	}

	st.mu.Lock()
	lat := st.latencies
	st.mu.Unlock()
	sort.Slice(lat, func(i, j int) bool { return lat[i] < lat[j] })
	pct := func(p float64) time.Duration {
		if len(lat) == 0 {
			return 0
		}
		return lat[int(float64(len(lat)-1)*p)]
	}
	var cpuSum float64
	for _, v := range cpuSamples {
		cpuSum += v
	}
	avgCPU := 0.0
	if len(cpuSamples) > 0 {
		avgCPU = cpuSum / float64(len(cpuSamples))
	}
	mib := func(b int64) float64 { return float64(b) / (1 << 20) }
	fmt.Printf("\n%s %s/%s, Go %s\n", time.Now().Format("2006-01-02"), runtime.GOOS, runtime.GOARCH, runtime.Version())
	fmt.Printf("load: %d idle sockets + %d links (%d sockets), %d frames/s per direction, %d-char ciphertext, %s\n",
		*idle, *links, *idle+2**links, *rate, *size, duration.String())
	fmt.Printf("relay RSS: %.1f MiB with all sockets idle, %.1f MiB peak (ps), %.1f MiB max (rusage)\n", mib(idleRSS), mib(rssMax), mib(maxRSS))
	fmt.Printf("relay CPU: %.1f%% average of one core (ps), %s user + %s sys in total\n", avgCPU, userCPU.Round(time.Millisecond), sysCPU.Round(time.Millisecond))
	fmt.Printf("frames: %d sent, %d delivered (%.0f/s), %.1f MiB/s delivered\n", st.sent.Load(), st.received.Load(),
		float64(st.received.Load())/elapsed.Seconds(), mib(st.bytes.Load())/elapsed.Seconds())
	fmt.Printf("latency through the relay: p50 %s, p99 %s, max %s\n", pct(0.5).Round(10*time.Microsecond), pct(0.99).Round(10*time.Microsecond), pct(1).Round(10*time.Microsecond))
	for _, c := range idleConns {
		_ = c.ws.CloseNow()
	}
}

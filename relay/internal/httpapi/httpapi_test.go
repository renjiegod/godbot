package httpapi

import (
	"bytes"
	"compress/gzip"
	"context"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/coder/websocket"

	"github.com/renjiegod/godbot/relay/internal/gateway"
	"github.com/renjiegod/godbot/relay/internal/store"
)

func server(t *testing.T, opts Options) *httptest.Server {
	t.Helper()
	st, _ := store.Open(store.Options{})
	gw := gateway.New(gateway.Options{Store: st})
	opts.Gateway = gw
	srv := httptest.NewServer(New(opts))
	t.Cleanup(func() { gw.Close(); srv.Close() })
	return srv
}

func noRedirect() *http.Client {
	return &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
}

func get(t *testing.T, c *http.Client, method, url string, header http.Header) (*http.Response, string) {
	t.Helper()
	req, _ := http.NewRequest(method, url, nil)
	for k, v := range header {
		req.Header[k] = v
	}
	resp, err := c.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	b, _ := io.ReadAll(resp.Body)
	return resp, string(b)
}

func TestHealthzAndUnknownRoutes(t *testing.T) {
	srv := server(t, Options{})
	c := srv.Client()
	if resp, body := get(t, c, "GET", srv.URL+"/healthz", nil); resp.StatusCode != 200 || body != "ok\n" || resp.Header.Get("Content-Type") != "text/plain" {
		t.Fatalf("healthz: %d %q %s", resp.StatusCode, body, resp.Header.Get("Content-Type"))
	}
	for _, c2 := range []struct{ method, path string }{
		{"GET", "/healthz?x=1"}, {"HEAD", "/healthz"}, {"POST", "/healthz"}, {"GET", "/"}, {"GET", "/v1/link"},
		{"GET", "/metrics"}, {"GET", "/app/latest.json"}, {"GET", "/host/latest.json"}, {"GET", "/download/latest"}, {"GET", "/.well-known/assetlinks.json"},
		{"GET", "/admin"}, {"GET", "/admin/"},
	} {
		if resp, _ := get(t, c, c2.method, srv.URL+c2.path, nil); resp.StatusCode != 404 {
			t.Errorf("%s %s: %d", c2.method, c2.path, resp.StatusCode)
		}
	}
	upgrade := http.Header{"Connection": {"Upgrade"}, "Upgrade": {"websocket"}, "Sec-Websocket-Version": {"13"}, "Sec-Websocket-Key": {"dGhlIHNhbXBsZSBub25jZQ=="}}
	if resp, _ := get(t, c, "GET", srv.URL+"/v1/other", upgrade); resp.StatusCode != 404 {
		t.Fatalf("upgrade on another path: %d", resp.StatusCode)
	}
}

func TestLinkUpgradeIgnoresTheQuery(t *testing.T) {
	srv := server(t, Options{})
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	ws, _, err := websocket.Dial(ctx, "ws"+strings.TrimPrefix(srv.URL, "http")+"/v1/link?client=x", nil)
	if err != nil {
		t.Fatal(err)
	}
	_ = ws.CloseNow()
	if _, _, err := websocket.Dial(ctx, "ws"+strings.TrimPrefix(srv.URL, "http")+"/v1/link/", nil); err == nil {
		t.Fatal("trailing slash accepted")
	}
}

func TestMetrics(t *testing.T) {
	srv := server(t, Options{Metrics: true})
	resp, body := get(t, srv.Client(), "GET", srv.URL+"/metrics", nil)
	if resp.StatusCode != 200 {
		t.Fatal(resp.StatusCode)
	}
	for _, want := range []string{"godbot_relay_sockets 0", `godbot_relay_peers{role="host"} 0`, "godbot_relay_links 0",
		"godbot_relay_push_enabled 0", "godbot_relay_connections_total 0", "# TYPE godbot_relay_errors_total counter"} {
		if !strings.Contains(body, want) {
			t.Errorf("metrics lack %q:\n%s", want, body)
		}
	}
}

func TestAssetLinks(t *testing.T) {
	fp := strings.TrimSuffix(strings.Repeat("AB:", 32), ":")
	srv := server(t, Options{AppPackage: "io.github.renjiegod.godbot", AppCertSHA256: []string{fp}})
	resp, body := get(t, srv.Client(), "GET", srv.URL+"/.well-known/assetlinks.json", nil)
	want := `[{"relation":["delegate_permission/common.handle_all_urls"],"target":{"namespace":"android_app","package_name":"io.github.renjiegod.godbot","sha256_cert_fingerprints":["` + fp + `"]}}]`
	if resp.StatusCode != 200 || body != want || resp.Header.Get("Content-Type") != "application/json" {
		t.Fatalf("%d %s", resp.StatusCode, body)
	}
}

func TestAppDownloads(t *testing.T) {
	dir := t.TempDir()
	apk := strings.Repeat("A", 1000)
	_ = os.WriteFile(filepath.Join(dir, "godbot-0.1.0.apk"), []byte(apk), 0o644)
	_ = os.WriteFile(filepath.Join(dir, ".secret"), []byte("x"), 0o644)
	_ = os.Mkdir(filepath.Join(dir, "sub"), 0o755)
	srv := server(t, Options{AppDir: dir})
	c := noRedirect()

	if resp, _ := get(t, c, "GET", srv.URL+"/download/latest", nil); resp.StatusCode != 404 {
		t.Fatalf("latest without manifest: %d", resp.StatusCode)
	}
	manifest := `{"versionName":"0.1.0","versionCode":100,"url":"godbot-0.1.0.apk","sha256":"x","size":1000}`
	_ = os.WriteFile(filepath.Join(dir, "latest.json"), []byte(manifest), 0o644)

	resp, body := get(t, c, "GET", srv.URL+"/app/latest.json", nil)
	if resp.StatusCode != 200 || body != manifest || resp.Header.Get("Cache-Control") != "no-cache" {
		t.Fatalf("latest.json: %d %s", resp.StatusCode, body)
	}
	resp, _ = get(t, c, "GET", srv.URL+"/download/latest", nil)
	if resp.StatusCode != http.StatusFound || resp.Header.Get("Location") != "/download/godbot-0.1.0.apk" {
		t.Fatalf("redirect: %d %s", resp.StatusCode, resp.Header.Get("Location"))
	}
	resp, body = get(t, c, "GET", srv.URL+"/download/godbot-0.1.0.apk", nil)
	if resp.StatusCode != 200 || body != apk || resp.Header.Get("Content-Type") != "application/vnd.android.package-archive" ||
		!strings.Contains(resp.Header.Get("Content-Disposition"), "godbot-0.1.0.apk") {
		t.Fatalf("apk: %d %v", resp.StatusCode, resp.Header)
	}
	resp, body = get(t, c, "GET", srv.URL+"/download/godbot-0.1.0.apk", http.Header{"Range": {"bytes=0-9"}})
	if resp.StatusCode != http.StatusPartialContent || len(body) != 10 {
		t.Fatalf("range: %d %d", resp.StatusCode, len(body))
	}
	for _, p := range []string{"/download/.secret", "/download/sub", "/download/latest.json", "/download/..%2Flatest.json", "/download/missing.apk", "/download/"} {
		if resp, _ := get(t, c, "GET", srv.URL+p, nil); resp.StatusCode != 404 {
			t.Errorf("%s: %d", p, resp.StatusCode)
		}
	}

	_ = os.WriteFile(filepath.Join(dir, "latest.json"), []byte(`{"url":"https://cdn.example/godbot.apk"}`), 0o644)
	if resp, _ := get(t, c, "GET", srv.URL+"/download/latest", nil); resp.Header.Get("Location") != "https://cdn.example/godbot.apk" {
		t.Fatalf("absolute url: %s", resp.Header.Get("Location"))
	}
	_ = os.WriteFile(filepath.Join(dir, "latest.json"), []byte(`{"versionName":"x"}`), 0o644)
	if resp, _ := get(t, c, "GET", srv.URL+"/download/latest", nil); resp.StatusCode != 404 {
		t.Fatalf("manifest without url: %d", resp.StatusCode)
	}
	_ = os.WriteFile(filepath.Join(dir, "latest.json"), []byte(`not json`), 0o644)
	if resp, _ := get(t, c, "GET", srv.URL+"/app/latest.json", nil); resp.StatusCode != 404 {
		t.Fatalf("broken manifest served: %d", resp.StatusCode)
	}
}

func TestHostLatestManifestAndETag(t *testing.T) {
	dir := t.TempDir()
	srv := server(t, Options{HostDir: dir})
	c := srv.Client()

	if resp, _ := get(t, c, "GET", srv.URL+"/host/latest.json", nil); resp.StatusCode != 404 {
		t.Fatalf("missing host manifest: %d", resp.StatusCode)
	}
	manifest := `{"schema":"godbot.host-manifest.v1","repo":"renjiegod/godbot","stable":{"version":"2.0.20","tag":"v2.0.20"}}`
	_ = os.WriteFile(filepath.Join(dir, "latest.json"), []byte(manifest), 0o644)

	resp, body := get(t, c, "GET", srv.URL+"/host/latest.json", nil)
	if resp.StatusCode != 200 || body != manifest || resp.Header.Get("Content-Type") != "application/json" || resp.Header.Get("Cache-Control") != "no-cache" {
		t.Fatalf("host latest: %d %q %v", resp.StatusCode, body, resp.Header)
	}
	etag := resp.Header.Get("ETag")
	if etag == "" {
		t.Fatal("missing ETag on /host/latest.json")
	}
	resp, body = get(t, c, "GET", srv.URL+"/host/latest.json", http.Header{"If-None-Match": {etag}})
	if resp.StatusCode != http.StatusNotModified || body != "" || resp.Header.Get("ETag") != etag {
		t.Fatalf("304 check: %d %q %v", resp.StatusCode, body, resp.Header)
	}
	resp, body = get(t, c, "GET", srv.URL+"/host/latest.json", http.Header{"If-None-Match": {"W/" + etag}})
	if resp.StatusCode != http.StatusNotModified || body != "" {
		t.Fatalf("weak 304 check: %d %q", resp.StatusCode, body)
	}
	resp, body = get(t, c, "HEAD", srv.URL+"/host/latest.json", nil)
	if resp.StatusCode != 200 || body != "" || resp.Header.Get("ETag") != etag {
		t.Fatalf("HEAD check: %d %q %v", resp.StatusCode, body, resp.Header)
	}
	_ = os.WriteFile(filepath.Join(dir, "latest.json"), []byte(`not json`), 0o644)
	if resp, _ := get(t, c, "GET", srv.URL+"/host/latest.json", nil); resp.StatusCode != 404 {
		t.Fatalf("broken host manifest served: %d", resp.StatusCode)
	}
}

func TestAppDownloadGzip(t *testing.T) {
	dir := t.TempDir()
	apk := strings.Repeat("Godbot APK ", 500)
	var buf bytes.Buffer
	zw := gzip.NewWriter(&buf)
	_, _ = zw.Write([]byte(apk))
	_ = zw.Close()
	_ = os.WriteFile(filepath.Join(dir, "godbot-0.1.0.apk"), []byte(apk), 0o644)
	srv := server(t, Options{AppDir: dir})
	url := srv.URL + "/download/godbot-0.1.0.apk"
	gz := http.Header{"Accept-Encoding": {"gzip"}}

	// No .gz copy: the APK itself.
	resp, body := get(t, srv.Client(), "GET", url, gz)
	if resp.StatusCode != 200 || body != apk || resp.Header.Get("Content-Encoding") != "" || resp.Header.Get("Vary") != "Accept-Encoding" {
		t.Fatalf("without copy: %d %v", resp.StatusCode, resp.Header)
	}
	plainTag := resp.Header.Get("ETag")

	_ = os.WriteFile(filepath.Join(dir, "godbot-0.1.0.apk.gz"), buf.Bytes(), 0o644)
	resp, body = get(t, srv.Client(), "GET", url, gz)
	if resp.StatusCode != 200 || body != buf.String() || resp.Header.Get("Content-Encoding") != "gzip" ||
		resp.Header.Get("Content-Type") != "application/vnd.android.package-archive" ||
		!strings.Contains(resp.Header.Get("Content-Disposition"), "filename=godbot-0.1.0.apk") ||
		resp.Header.Get("ETag") == plainTag || resp.Header.Get("Content-Length") != strconv.Itoa(buf.Len()) {
		t.Fatalf("gzip: %d %d bytes %v", resp.StatusCode, len(body), resp.Header)
	}
	// A client that decodes transparently ends up with the APK.
	if resp, body := get(t, srv.Client(), "GET", url, nil); body != apk || !resp.Uncompressed {
		t.Fatalf("transparent decode: %d bytes, uncompressed=%v", len(body), resp.Uncompressed)
	}
	resp, body = get(t, srv.Client(), "GET", url, http.Header{"Accept-Encoding": {"gzip"}, "Range": {"bytes=0-9"}})
	if resp.StatusCode != http.StatusPartialContent || body != buf.String()[:10] || resp.Header.Get("Content-Encoding") != "gzip" {
		t.Fatalf("gzip range: %d %q", resp.StatusCode, body)
	}
	for _, ae := range []string{"identity", "gzip;q=0", "br, *;q=0", "deflate"} {
		resp, body := get(t, srv.Client(), "GET", url, http.Header{"Accept-Encoding": {ae}})
		if body != apk || resp.Header.Get("Content-Encoding") != "" {
			t.Errorf("Accept-Encoding %q: got %d bytes, encoding %q", ae, len(body), resp.Header.Get("Content-Encoding"))
		}
	}
	for _, ae := range []string{"gzip, deflate, br", "br;q=1.0, gzip;q=0.8", "*", "X-GZIP"} {
		if resp, _ := get(t, srv.Client(), "GET", url, http.Header{"Accept-Encoding": {ae}}); resp.Header.Get("Content-Encoding") != "gzip" {
			t.Errorf("Accept-Encoding %q: not gzip", ae)
		}
	}

	// A copy left over from another APK of the same name is ignored.
	_ = os.WriteFile(filepath.Join(dir, "godbot-0.1.0.apk"), []byte(apk+"!"), 0o644)
	if resp, body := get(t, srv.Client(), "GET", url, gz); body != apk+"!" || resp.Header.Get("Content-Encoding") != "" {
		t.Fatalf("stale copy served: %d bytes %v", len(body), resp.Header)
	}
	_ = os.WriteFile(filepath.Join(dir, "godbot-0.1.0.apk.gz"), []byte("not gzip but long enough"), 0o644)
	if resp, _ := get(t, srv.Client(), "GET", url, gz); resp.Header.Get("Content-Encoding") != "" {
		t.Fatal("non-gzip copy served")
	}
}

func TestAppDownloadRecompressedAPK(t *testing.T) {
	dir := t.TempDir()
	apkPath := filepath.Join(dir, "godbot-0.1.0.apk")
	apk := strings.Repeat("Godbot APK ", 500)
	if err := os.WriteFile(apkPath, []byte(apk), 0o644); err != nil {
		t.Fatal(err)
	}
	writeGzip := func(name string, modified time.Time) string {
		var buf bytes.Buffer
		zw := gzip.NewWriter(&buf)
		zw.Name = name
		if _, err := io.WriteString(zw, apk); err != nil {
			t.Fatal(err)
		}
		if err := zw.Close(); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(apkPath+".gz", buf.Bytes(), 0o644); err != nil {
			t.Fatal(err)
		}
		if err := os.Chtimes(apkPath+".gz", modified, modified); err != nil {
			t.Fatal(err)
		}
		return buf.String()
	}
	firstModified := time.Now().Add(-time.Minute).Truncate(time.Second)
	first := writeGzip("first.apk", firstModified)
	srv := server(t, Options{AppDir: dir})
	url := srv.URL + "/download/godbot-0.1.0.apk"
	gz := http.Header{"Accept-Encoding": {"gzip"}}
	resp, body := get(t, srv.Client(), "GET", url, gz)
	oldTag := resp.Header.Get("ETag")
	if resp.StatusCode != http.StatusOK || body != first || oldTag == "" {
		t.Fatalf("original gzip: status=%d, ETag=%q", resp.StatusCode, oldTag)
	}

	second := writeGzip("other.apk", firstModified.Add(time.Second))
	gz.Set("If-None-Match", oldTag)
	resp, body = get(t, srv.Client(), "GET", url, gz)
	newTag := resp.Header.Get("ETag")
	if resp.StatusCode != http.StatusOK || body != second || newTag == "" || newTag == oldTag {
		t.Errorf("recompressed gzip must invalidate the cached representation: status=%d, ETag=%q", resp.StatusCode, newTag)
	}
	gz.Del("If-None-Match")
	gz.Set("Range", "bytes=10-")
	gz.Set("If-Range", oldTag)
	if resp, body := get(t, srv.Client(), "GET", url, gz); resp.StatusCode != http.StatusOK || body != second {
		t.Errorf("an old resume must receive the entire gzip: status=%d, bytes=%d", resp.StatusCode, len(body))
	}
	gz.Set("If-Range", newTag)
	if resp, body := get(t, srv.Client(), "GET", url, gz); resp.StatusCode != http.StatusPartialContent || body != second[10:] {
		t.Errorf("matching resume: status=%d, bytes=%d", resp.StatusCode, len(body))
	}
}

func TestAdminRoutes(t *testing.T) {
	var seen []string
	admin := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seen = append(seen, r.Method+" "+r.URL.Path)
		w.WriteHeader(http.StatusTeapot)
	})
	srv := server(t, Options{Admin: admin})
	for _, c := range []struct{ method, path string }{{"GET", "/admin"}, {"GET", "/admin/"}, {"POST", "/admin/api/login"}, {"GET", "/admin/assets/app.js"}} {
		if resp, _ := get(t, srv.Client(), c.method, srv.URL+c.path, nil); resp.StatusCode != http.StatusTeapot {
			t.Errorf("%s %s: %d", c.method, c.path, resp.StatusCode)
		}
	}
	if resp, _ := get(t, srv.Client(), "GET", srv.URL+"/administrator", nil); resp.StatusCode != 404 || len(seen) != 4 {
		t.Fatalf("/administrator: %d, admin saw %v", resp.StatusCode, seen)
	}
}

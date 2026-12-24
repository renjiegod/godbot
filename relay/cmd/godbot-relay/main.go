// Command godbot-relay is the Godbot phone link relay: it pairs the Godbot app
// with Godbot on a computer and forwards their end-to-end encrypted frames.
//
//	godbot-relay              run the relay (configuration: GODBOT_RELAY_* variables)
//	godbot-relay healthcheck  exit 0 when the local relay answers /healthz
//	godbot-relay admin-token  make a new admin page token and print its hash
//	godbot-relay app status|publish|rollback
//	                          check, publish or roll back the App release in
//	                          GODBOT_RELAY_APP_DIR, without touching the
//	                          running relay (godbot-relay app -h)
//	godbot-relay host status|publish|rollback
//	                          check, publish or roll back the signed Go host
//	                          manifest served at /host/latest.json
//	godbot-relay version      print the version
package main

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"net"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"syscall"
	"time"

	"github.com/renjiegod/godbot/relay/internal/account"
	"github.com/renjiegod/godbot/relay/internal/admin"
	"github.com/renjiegod/godbot/relay/internal/authlogin"
	"github.com/renjiegod/godbot/relay/internal/config"
	"github.com/renjiegod/godbot/relay/internal/events"
	"github.com/renjiegod/godbot/relay/internal/gateway"
	"github.com/renjiegod/godbot/relay/internal/githublogin"
	"github.com/renjiegod/godbot/relay/internal/httpapi"
	"github.com/renjiegod/godbot/relay/internal/push"
	"github.com/renjiegod/godbot/relay/internal/store"
	"github.com/renjiegod/godbot/relay/internal/turn"
)

// version is set at build time with -ldflags "-X main.version=…".
var version = "0.2.3"

// eventsKept is how many recent log records the admin page can show.
const eventsKept = 1000

func main() {
	if len(os.Args) > 1 {
		switch os.Args[1] {
		case "healthcheck":
			os.Exit(healthcheck(os.LookupEnv))
		case "admin-token":
			adminToken(os.Stdout)
			return
		case "app":
			os.Exit(appCommand(os.Args[2:], os.LookupEnv, os.Stdout, os.Stderr))
		case "host":
			os.Exit(hostCommand(os.Args[2:], os.LookupEnv, os.Stdout, os.Stderr))
		case "version", "-version", "--version":
			fmt.Println(version)
			return
		default:
			fmt.Fprintf(os.Stderr, "unknown command %q (use: healthcheck, admin-token, app, host, version)\n", os.Args[1])
			os.Exit(2)
		}
	}
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()
	if err := run(ctx, os.LookupEnv, os.Stdout, os.Stderr); err != nil {
		fmt.Fprintln(os.Stderr, "godbot-relay:", err)
		os.Exit(1)
	}
}

// run starts the relay and blocks until ctx is cancelled, then shuts down:
// it stops accepting, destroys the open sockets and writes the database.
func run(ctx context.Context, lookup config.Lookup, stdout, stderr io.Writer) error {
	cfg, err := config.FromEnv(lookup)
	if err != nil {
		return err
	}
	gh, err := githublogin.New(cfg.GitHub, nil)
	if err != nil {
		return err
	}
	authRegistry, err := authlogin.NewRegistry(cfg.AuthProviders, gh, nil)
	if err != nil {
		return err
	}
	var turnHandler http.Handler
	if cfg.TURNCredentialsFile != "" {
		issuer, err := turn.Load(cfg.TURNCredentialsFile)
		if err != nil {
			return err
		}
		turnHandler = issuer
	}
	started := time.Now()
	ring := events.NewRing(eventsKept)
	logger := slog.New(events.Tee(slog.NewJSONHandler(stderr, nil), ring))
	st, err := store.Open(store.Options{Path: cfg.DataPath, Logger: logger})
	if err != nil {
		return err
	}
	var sender push.Sender
	if cfg.FCMCredentials != "" {
		creds, err := os.ReadFile(cfg.FCMCredentials)
		if err != nil {
			_ = st.Close()
			return fmt.Errorf("read FCM credentials: %w", err)
		}
		fcm, err := push.NewFCM(push.FCMOptions{Credentials: creds, Endpoint: cfg.FCMEndpoint, TokenURL: cfg.FCMTokenURL})
		if err != nil {
			_ = st.Close()
			return err
		}
		sender = fcm
	}
	accounts, err := account.Open(cfg.DataPath)
	if err != nil {
		_ = st.Close()
		return fmt.Errorf("open relay account store: %w", err)
	}
	defer accounts.Close()
	cleanupCtx, stopCleanup := context.WithCancel(ctx)
	cleanupDone := make(chan struct{})
	go func() {
		defer close(cleanupDone)
		sweepTransfers(cleanupCtx, accounts, logger)
	}()
	defer func() {
		stopCleanup()
		<-cleanupDone
	}()
	gw := gateway.New(gateway.Options{
		Accounts:                  accounts,
		GitHub:                    gh,
		AuthProviders:             authRegistry,
		DisablePasswordLogin:      cfg.DisablePasswordLogin,
		DisablePasswordRegister:   cfg.DisablePasswordRegister,
		RequireAccount:            cfg.RequireAccount,
		AccountRequestsPerMinute:  cfg.AccountRequestsPerMinute,
		MaxBytesPerHourPerAccount: cfg.MaxBytesPerHourPerAccount,
		Store:                     st,
		ServerVersion:             "godbot-relay/" + version,
		MaxSockets:                cfg.MaxSockets,
		MaxLinks:                  cfg.MaxLinks,
		MaxSocketsPerAddress:      cfg.MaxSocketsPerAddress,
		MaxNewDevicesPerHour:      cfg.MaxNewDevicesPerHour,
		MaxBytesPerHour:           cfg.MaxBytesPerHour,
		TrustProxy:                cfg.TrustProxy,
		DeviceTTL:                 cfg.DeviceTTL,
		Push:                      sender,
		Logger:                    logger,
	})
	var adminPage http.Handler
	if cfg.AdminTokenSHA256 != "" {
		page, err := admin.New(admin.Options{
			TokenSHA256: cfg.AdminTokenSHA256,
			Gateway:     gw,
			Store:       st,
			Events:      ring,
			AppDir:      cfg.AppDir,
			Started:     started,
			Logger:      logger,
			Info: admin.Info{
				Version:              version,
				Push:                 sender != nil,
				Persistent:           cfg.DataPath != "",
				Metrics:              cfg.Metrics,
				TrustProxy:           cfg.TrustProxy,
				MaxSockets:           cfg.MaxSockets,
				MaxLinks:             cfg.MaxLinks,
				MaxSocketsPerAddress: cfg.MaxSocketsPerAddress,
				MaxNewDevicesPerHour: cfg.MaxNewDevicesPerHour,
				MaxBytesPerHour:      cfg.MaxBytesPerHour,
				DeviceTTLDays:        cfg.DeviceTTL.Hours() / 24,
			},
		})
		if err != nil {
			gw.Close()
			_ = st.Close()
			return err
		}
		adminPage = page
	}
	handler := httpapi.New(httpapi.Options{
		TURN:          turnHandler,
		Gateway:       gw,
		Metrics:       cfg.Metrics,
		AppDir:        cfg.AppDir,
		HostDir:       cfg.HostDir,
		AppPackage:    cfg.AppPackage,
		AppCertSHA256: cfg.AppCertSHA256,
		Admin:         adminPage,
	})
	ln, err := net.Listen("tcp", net.JoinHostPort(cfg.Host, strconv.Itoa(cfg.Port)))
	if err != nil {
		gw.Close()
		_ = st.Close()
		return err
	}
	srv := &http.Server{
		Handler:           handler,
		ReadHeaderTimeout: 10 * time.Second,
		IdleTimeout:       60 * time.Second,
		ErrorLog:          slog.NewLogLogger(logger.Handler(), slog.LevelDebug),
	}
	addr := ln.Addr().(*net.TCPAddr)
	host := addr.IP.String()
	if addr.IP.IsUnspecified() {
		// Go listens dual-stack for 0.0.0.0; show the address that was asked for.
		host = cfg.Host
	}
	if ip := net.ParseIP(host); ip != nil && ip.To4() == nil {
		host = "[" + host + "]"
	}
	fmt.Fprintf(stdout, "godbot-relay listening on ws://%s:%d%s\n", host, addr.Port, httpapi.LinkPath)
	logger.Info("godbot-relay started", "version", version, "address", ln.Addr().String(),
		"push", sender != nil, "persistent", cfg.DataPath != "", "app_downloads", cfg.AppDir != "",
		"admin", adminPage != nil, "github_login", gh != nil, "auth_providers", len(authRegistry.Descriptors()),
		"require_account", cfg.RequireAccount)

	served := make(chan error, 1)
	go func() { served <- srv.Serve(ln) }()
	select {
	case <-ctx.Done():
	case err := <-served:
		if !errors.Is(err, http.ErrServerClosed) {
			gw.Close()
			_ = st.Close()
			return err
		}
	}
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	_ = srv.Shutdown(shutdownCtx)
	gw.Close()
	if err := st.Close(); err != nil {
		return fmt.Errorf("write database: %w", err)
	}
	logger.Info("godbot-relay stopped")
	return nil
}

func sweepTransfers(ctx context.Context, accounts *account.Store, logger *slog.Logger) {
	ticker := time.NewTicker(time.Minute)
	defer ticker.Stop()
	for {
		if err := accounts.PruneTransfers(ctx, time.Now()); err != nil && ctx.Err() == nil {
			logger.Error("clean up expired transfers", "error", err)
		}
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
		}
	}
}

// adminToken prints a new random admin token and the line that configures
// the relay with its hash. Only the hash goes into the relay's environment.
func adminToken(w io.Writer) {
	var raw [32]byte
	_, _ = rand.Read(raw[:])
	token := base64.RawURLEncoding.EncodeToString(raw[:])
	sum := sha256.Sum256([]byte(token))
	fmt.Fprintf(w, "token: %s\nGODBOT_RELAY_ADMIN_TOKEN_SHA256=%s\n", token, hex.EncodeToString(sum[:]))
}

func healthcheck(lookup config.Lookup) int {
	port := "8787"
	if v, ok := lookup("GODBOT_RELAY_PORT"); ok && v != "" && v != "0" {
		port = v
	}
	client := &http.Client{Timeout: 3 * time.Second}
	resp, err := client.Get("http://127.0.0.1:" + port + "/healthz")
	if err != nil {
		fmt.Fprintln(os.Stderr, "healthcheck:", err)
		return 1
	}
	_ = resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		fmt.Fprintln(os.Stderr, "healthcheck: HTTP", resp.StatusCode)
		return 1
	}
	return 0
}

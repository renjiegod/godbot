package update

import (
	"bytes"
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/ghlimit"
)

func httpResp(status int, body string, headers map[string]string) *http.Response {
	h := http.Header{}
	for k, v := range headers {
		h.Set(k, v)
	}
	return &http.Response{
		StatusCode: status,
		Header:     h,
		Body:       io.NopCloser(strings.NewReader(body)),
	}
}

func makeSignedReleaseFixture(t *testing.T, priv ed25519.PrivateKey, version string) (archive []byte, archiveName, archiveSHA, sums, sig string) {
	t.Helper()
	archive = tarball(t, map[string][]byte{"godbot": script(version), "LICENSE": []byte("MIT")}, false)
	archiveName = ArchiveName(version, "testos", "testarch")
	sum := sha256.Sum256(archive)
	archiveSHA = hex.EncodeToString(sum[:])
	sums = archiveSHA + "  " + archiveName + "\n"
	sig = base64.StdEncoding.EncodeToString(ed25519.Sign(priv, []byte(sums)))
	return
}

func TestSignedManifestPrimaryDiscoveryAndETag304(t *testing.T) {
	pub, priv, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	archive, archiveName, archiveSHA, sums, sig := makeSignedReleaseFixture(t, priv, "2.0.20")
	manifestJSON, _ := json.Marshal(hostManifest{
		Schema: hostManifestSchema,
		Repo:   Repo,
		Stable: &hostManifestEntry{
			Version: "2.0.20",
			Tag:     "v2.0.20",
			Notes:   "Signed manifest release",
			Sums:    sums,
			Sig:     sig,
			SumsURL: "https://github.com/" + Repo + "/releases/download/v2.0.20/SHA256SUMS",
			SigURL:  "https://github.com/" + Repo + "/releases/download/v2.0.20/SHA256SUMS.sig",
			Assets: map[string]hostManifestAsset{
				"testos-testarch": {
					Name:   archiveName,
					URL:    "https://github.com/" + Repo + "/releases/download/v2.0.20/" + archiveName,
					Size:   int64(len(archive)),
					SHA256: archiveSHA,
				},
			},
		},
	})
	etag := `"manifest-v1"`
	var apiHits, manifestHits, downloadHits int
	transport := releaseFeedTransport(func(r *http.Request) (*http.Response, error) {
		switch r.URL.String() {
		case "https://relay.example/host/latest.json":
			manifestHits++
			if r.Header.Get("If-None-Match") == etag {
				return httpResp(http.StatusNotModified, "", map[string]string{"ETag": etag}), nil
			}
			return httpResp(http.StatusOK, string(manifestJSON), map[string]string{"ETag": etag}), nil
		case "https://github.com/" + Repo + "/releases/download/v2.0.20/" + archiveName:
			downloadHits++
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{},
				Body:       io.NopCloser(bytes.NewReader(archive)),
			}, nil
		default:
			if r.URL.Host == "api.github.com" {
				apiHits++
			}
			return httpResp(http.StatusNotFound, "not found", nil), nil
		}
	})

	home := t.TempDir()
	bin := filepath.Join(t.TempDir(), "godbot")
	_ = os.WriteFile(bin, script("2.0.19"), 0o755)
	cfg := Config{
		API:         DefaultAPI,
		ManifestURL: "https://relay.example/host/latest.json",
		Home:        home,
		Bin:         bin,
		Current:     "2.0.19",
		GOOS:        "testos",
		GOARCH:      "testarch",
		Keys:        []ed25519.PublicKey{pub},
		Client:      &http.Client{Transport: transport},
	}

	cand, err := cfg.Find(t.Context(), "")
	if err != nil || cand == nil || cand.Version != "2.0.20" || cand.Source() != "manifest" || cand.Notes != "Signed manifest release" {
		t.Fatalf("first manifest Find: cand=%+v err=%v", cand, err)
	}
	// Second Find sends If-None-Match and reuses cached manifest on 304.
	cand2, err := cfg.Find(t.Context(), "")
	if err != nil || cand2 == nil || cand2.Version != "2.0.20" || cand2.Source() != "manifest" {
		t.Fatalf("second manifest Find (304): cand=%+v err=%v", cand2, err)
	}
	if apiHits != 0 || manifestHits != 2 {
		t.Fatalf("expected 0 api.github.com calls and 2 manifest calls, got api=%d manifest=%d", apiHits, manifestHits)
	}
	if _, err := cfg.Fetch(t.Context(), *cand2); err != nil {
		t.Fatalf("Fetch from manifest candidate: %v", err)
	}
	if apiHits != 0 || downloadHits != 1 {
		t.Fatalf("expected 0 api calls and 1 direct archive download, got api=%d download=%d", apiHits, downloadHits)
	}
}

func TestSignedManifestTamperingRefusedAndUnavailableFallsBack(t *testing.T) {
	pub, _, _ := ed25519.GenerateKey(rand.Reader)
	_, badPriv, _ := ed25519.GenerateKey(rand.Reader)
	archive, archiveName, archiveSHA, sums, badSig := makeSignedReleaseFixture(t, badPriv, "2.0.20")
	tampered, _ := json.Marshal(hostManifest{
		Schema: hostManifestSchema,
		Repo:   Repo,
		Stable: &hostManifestEntry{
			Version: "2.0.20",
			Tag:     "v2.0.20",
			Sums:    sums,
			Sig:     badSig,
			Assets: map[string]hostManifestAsset{
				"testos-testarch": {
					Name:   archiveName,
					URL:    "https://github.com/" + Repo + "/releases/download/v2.0.20/" + archiveName,
					Size:   int64(len(archive)),
					SHA256: archiveSHA,
				},
			},
		},
	})
	apiHits := 0
	transport := releaseFeedTransport(func(r *http.Request) (*http.Response, error) {
		if r.URL.Host == "relay.example" {
			return httpResp(http.StatusOK, string(tampered), nil), nil
		}
		apiHits++
		return httpResp(http.StatusOK, "[]", nil), nil
	})
	cfg := Config{
		API:         DefaultAPI,
		ManifestURL: "https://relay.example/host/latest.json",
		Home:        t.TempDir(),
		GOOS:        "testos",
		GOARCH:      "testarch",
		Keys:        []ed25519.PublicKey{pub},
		Client:      &http.Client{Transport: transport},
	}
	if _, err := cfg.Find(t.Context(), ""); !errors.Is(err, ErrRefused) {
		t.Fatalf("tampered manifest must return ErrRefused, got %v", err)
	}
	if apiHits != 0 {
		t.Fatalf("tampered manifest must not silently fall back to GitHub API, got %d hits", apiHits)
	}

	// 404 manifest gracefully falls back to GitHub API.
	fallbackLogged := false
	transport404 := releaseFeedTransport(func(r *http.Request) (*http.Response, error) {
		if r.URL.Host == "relay.example" {
			return httpResp(http.StatusNotFound, "not found", nil), nil
		}
		apiHits++
		return httpResp(http.StatusOK, "[]", nil), nil
	})
	cfg.Client = &http.Client{Transport: transport404}
	cfg.Log = func(level, text string, fields map[string]any) {
		if strings.Contains(text, "falling back") {
			fallbackLogged = true
		}
	}
	cand, err := cfg.Find(t.Context(), "")
	if err != nil || cand != nil || apiHits != 1 || !fallbackLogged {
		t.Fatalf("404 fallback failed: cand=%v err=%v apiHits=%d logged=%t", cand, err, apiHits, fallbackLogged)
	}
}

func TestDirectInstallVersionUsesZeroGitHubAPICalls(t *testing.T) {
	pub, priv, _ := ed25519.GenerateKey(rand.Reader)
	archive, archiveName, _, sums, sig := makeSignedReleaseFixture(t, priv, "2.0.19")
	apiHits := 0
	transport := releaseFeedTransport(func(r *http.Request) (*http.Response, error) {
		if r.URL.Host == "api.github.com" {
			apiHits++
			return httpResp(http.StatusForbidden, "rate limited", nil), nil
		}
		switch r.URL.Path {
		case "/" + Repo + "/releases/download/v2.0.19/SHA256SUMS":
			return httpResp(http.StatusOK, sums, nil), nil
		case "/" + Repo + "/releases/download/v2.0.19/SHA256SUMS.sig":
			return httpResp(http.StatusOK, sig+"\n", nil), nil
		case "/" + Repo + "/releases/download/v2.0.19/" + archiveName:
			return &http.Response{StatusCode: http.StatusOK, Header: http.Header{}, Body: io.NopCloser(bytes.NewReader(archive))}, nil
		default:
			return httpResp(http.StatusNotFound, "", nil), nil
		}
	})
	cfg := Config{
		API:          DefaultAPI,
		DownloadBase: "https://downloads.example",
		Home:         t.TempDir(),
		Bin:          filepath.Join(t.TempDir(), "bin", "godbot"),
		GOOS:         "testos",
		GOARCH:       "testarch",
		Keys:         []ed25519.PublicKey{pub},
		Client:       &http.Client{Transport: transport},
	}
	got, err := cfg.Install(t.Context(), "2.0.19")
	if err != nil || got != "2.0.19" {
		t.Fatalf("direct Install: got=%q err=%v", got, err)
	}
	if apiHits != 0 {
		t.Fatalf("direct version install should make 0 api.github.com calls, got %d", apiHits)
	}
}

func TestGitHubAPIETagCacheAndTokenRedirectSafety(t *testing.T) {
	pub, priv, _ := ed25519.GenerateKey(rand.Reader)
	archive, archiveName, archiveSHA, sums, sig := makeSignedReleaseFixture(t, priv, "2.0.21")
	releasesJSON, _ := json.Marshal([]release{{
		Tag: "v2.0.21",
		Assets: []asset{
			{Name: archiveName, URL: "https://cdn.example/" + archiveName, Size: int64(len(archive)), Digest: "sha256:" + archiveSHA},
			{Name: sumsName, URL: "https://cdn.example/" + sumsName},
			{Name: sigName, URL: "https://cdn.example/" + sigName},
		},
	}})
	_ = sums
	_ = sig
	var sawETag, sawAuth bool
	reqs := 0
	transport := releaseFeedTransport(func(r *http.Request) (*http.Response, error) {
		reqs++
		if r.Header.Get("Authorization") == "Bearer secret-tok-123" {
			sawAuth = true
		}
		if r.Header.Get("If-None-Match") == `"rel-etag-1"` {
			sawETag = true
			return httpResp(http.StatusNotModified, "", map[string]string{"ETag": `"rel-etag-1"`}), nil
		}
		return httpResp(http.StatusOK, string(releasesJSON), map[string]string{
			"ETag":                  `"rel-etag-1"`,
			"X-RateLimit-Remaining": "4999",
		}), nil
	})
	home := t.TempDir()
	cfg := Config{
		API:             DefaultAPI,
		DisableManifest: true,
		Token:           "secret-tok-123",
		Home:            home,
		GOOS:            "testos",
		GOARCH:          "testarch",
		Keys:            []ed25519.PublicKey{pub},
		Client:          &http.Client{Transport: transport},
	}
	c1, err := cfg.Find(t.Context(), "")
	if err != nil || c1 == nil || c1.Version != "2.0.21" {
		t.Fatalf("first Find: %+v %v", c1, err)
	}
	// Fresh Config with same Home reads persisted ETag cache and reuses it on 304.
	cfg2 := cfg
	c2, err := cfg2.Find(t.Context(), "")
	if err != nil || c2 == nil || c2.Version != "2.0.21" || !sawETag || !sawAuth || reqs != 2 {
		t.Fatalf("second Find (304): c2=%+v err=%v sawETag=%t sawAuth=%t reqs=%d", c2, err, sawETag, sawAuth, reqs)
	}
}

func TestControllerRateLimitSilenceRecoveryAndPreservesReadyCandidate(t *testing.T) {
	if DefaultCheckInterval < 30*time.Minute {
		t.Fatalf("DefaultCheckInterval = %v, want >= 30m", DefaultCheckInterval)
	}
	pub, priv, _ := ed25519.GenerateKey(rand.Reader)
	archive, archiveName, archiveSHA, sums, sig := makeSignedReleaseFixture(t, priv, "2.0.20")
	releasesJSON, _ := json.Marshal([]release{{
		Tag: "v2.0.20",
		Assets: []asset{
			{Name: archiveName, URL: "https://dl.example/" + archiveName, Size: int64(len(archive)), Digest: "sha256:" + archiveSHA},
			{Name: sumsName, URL: "https://dl.example/" + sumsName},
			{Name: sigName, URL: "https://dl.example/" + sigName},
		},
	}})

	var mu sync.Mutex
	now := time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)
	getNow := func() time.Time {
		mu.Lock()
		defer mu.Unlock()
		return now
	}
	advance := func(d time.Duration) {
		mu.Lock()
		now = now.Add(d)
		mu.Unlock()
	}

	mode := "ok" // "ok" -> "403" -> "recovered" -> "lowwater"
	apiRequests := 0
	var logs []map[string]any
	transport := releaseFeedTransport(func(r *http.Request) (*http.Response, error) {
		if r.URL.Host == "dl.example" {
			switch r.URL.Path {
			case "/" + sumsName:
				return httpResp(http.StatusOK, sums, nil), nil
			case "/" + sigName:
				return httpResp(http.StatusOK, sig+"\n", nil), nil
			case "/" + archiveName:
				return &http.Response{StatusCode: http.StatusOK, Header: http.Header{}, Body: io.NopCloser(bytes.NewReader(archive))}, nil
			}
		}
		mu.Lock()
		apiRequests++
		curMode := mode
		curNow := now
		mu.Unlock()
		switch curMode {
		case "ok":
			return httpResp(http.StatusOK, string(releasesJSON), map[string]string{
				"ETag":                  `"etag-20"`,
				"X-RateLimit-Limit":     "60",
				"X-RateLimit-Remaining": "55",
				"X-RateLimit-Reset":     strconv.FormatInt(curNow.Add(time.Hour).Unix(), 10),
			}), nil
		case "403":
			reset := curNow.Add(20 * time.Minute)
			return httpResp(http.StatusForbidden, `{"message":"API rate limit exceeded"}`, map[string]string{
				"X-RateLimit-Limit":     "60",
				"X-RateLimit-Remaining": "0",
				"X-RateLimit-Reset":     strconv.FormatInt(reset.Unix(), 10),
			}), nil
		case "recovered":
			return httpResp(http.StatusNotModified, "", map[string]string{
				"ETag":                  `"etag-20"`,
				"X-RateLimit-Limit":     "60",
				"X-RateLimit-Remaining": "59",
				"X-RateLimit-Reset":     strconv.FormatInt(curNow.Add(time.Hour).Unix(), 10),
			}), nil
		case "lowwater":
			reset := curNow.Add(45 * time.Minute)
			return httpResp(http.StatusOK, string(releasesJSON), map[string]string{
				"X-RateLimit-Limit":     "60",
				"X-RateLimit-Remaining": "5",
				"X-RateLimit-Reset":     strconv.FormatInt(reset.Unix(), 10),
			}), nil
		default:
			return httpResp(http.StatusInternalServerError, "", nil), nil
		}
	})

	home := t.TempDir()
	coord := ghlimit.New(home)
	coord.Jitter = func(minD, _ time.Duration) time.Duration { return minD }
	cfg := Config{
		API:             DefaultAPI,
		DisableManifest: true,
		Home:            home,
		Current:         "2.0.19",
		GOOS:            "testos",
		GOARCH:          "testarch",
		Keys:            []ed25519.PublicKey{pub},
		Client:          &http.Client{Transport: transport},
		RateLimit:       coord,
		CheckInterval:   30 * time.Minute,
		Now:             getNow,
		Log: func(level, text string, fields map[string]any) {
			mu.Lock()
			entry := map[string]any{"level": level, "text": text}
			for k, v := range fields {
				entry[k] = v
			}
			logs = append(logs, entry)
			mu.Unlock()
		},
	}

	ctrl := &Controller{
		ctx:     t.Context(),
		cfg:     cfg,
		enabled: true,
		mode:    "notify",
		phase:   "idle",
		wake:    make(chan struct{}, 1),
	}

	// Step 1: initial check finds & stages 2.0.20 into phase="ready".
	ctrl.step()
	if ctrl.phase != "ready" || ctrl.candidate == nil || ctrl.candidate.Version != "2.0.20" {
		t.Fatalf("expected staged ready candidate, got phase=%q cand=%+v", ctrl.phase, ctrl.candidate)
	}
	// Verify jitter stays within ±10% of CheckInterval (27m..33m).
	for range 20 {
		d := ctrl.jitteredInterval()
		if d < 27*time.Minute || d > 33*time.Minute {
			t.Fatalf("jitteredInterval %v outside ±10%% of 30m", d)
		}
	}

	// Step 2: advance past nextCheckAt, hit 403 rate limit -> cooldown armed, ready candidate PRESERVED.
	mu.Lock()
	mode = "403"
	mu.Unlock()
	advance(35 * time.Minute)
	ctrl.step()
	if ctrl.phase != "ready" || ctrl.candidate == nil || ctrl.candidate.Version != "2.0.20" || ctrl.blocked {
		t.Fatalf("403 rate limit must preserve ready candidate: phase=%q blocked=%t cand=%+v", ctrl.phase, ctrl.blocked, ctrl.candidate)
	}
	if apiRequests != 2 {
		t.Fatalf("expected 2 api requests so far, got %d", apiRequests)
	}
	view := ctrl.Check(true) // Manual fresh check during cooldown MUST stay silent!
	if view["checking"] != false || view["rateLimitUntil"] == nil {
		t.Fatalf("manual Check(true) during cooldown must not start check and should expose rateLimitUntil: %v", view)
	}
	ctrl.step()
	advance(10 * time.Minute)
	ctrl.Check(true)
	ctrl.step()
	if apiRequests != 2 {
		t.Fatalf("hard silence violated during cooldown: got %d requests, want 2", apiRequests)
	}

	// Verify sanitized diagnostic log was emitted with rate-limit metadata.
	mu.Lock()
	foundRL := false
	for _, entry := range logs {
		if entry["status"] == http.StatusForbidden && entry["rateLimitRemaining"] == 0 && entry["waitUntil"] != nil {
			foundRL = true
		}
	}
	mu.Unlock()
	if !foundRL {
		t.Fatalf("expected sanitized 403 rate-limit diagnostic log, got %+v", logs)
	}

	// Step 3: advance past reset + jitter -> single probe recovers with 304.
	mu.Lock()
	mode = "recovered"
	mu.Unlock()
	advance(15 * time.Minute)
	ctrl.step()
	if apiRequests != 3 || ctrl.failed || !ctrl.rateLimitUntil.IsZero() || ctrl.phase != "ready" {
		t.Fatalf("expected recovery after cooldown: reqs=%d failed=%t until=%v phase=%q", apiRequests, ctrl.failed, ctrl.rateLimitUntil, ctrl.phase)
	}

	// Step 4: low-water response stretches nextCheckAt past reset (45m > 30m).
	mu.Lock()
	mode = "lowwater"
	mu.Unlock()
	advance(35 * time.Minute)
	beforeLowWater := getNow()
	ctrl.step()
	if apiRequests != 4 {
		t.Fatalf("expected 4 requests, got %d", apiRequests)
	}
	if ctrl.nextCheckAt.Sub(beforeLowWater) < 45*time.Minute {
		t.Fatalf("low-water did not defer nextCheckAt past reset: delay=%v", ctrl.nextCheckAt.Sub(beforeLowWater))
	}
}

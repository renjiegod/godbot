package update

import (
	"context"
	"crypto/rand"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/ghlimit"
)

// DefaultManifestURL is the signed static host release manifest served by the
// Godbot relay. Clients check it first with ETag/If-None-Match and verify its
// embedded Ed25519-signed SHA256SUMS locally, requiring zero api.github.com calls.
const DefaultManifestURL = "https://123.57.160.164/host/latest.json"

const (
	hostManifestSchema  = "godbot.host-manifest.v1"
	manifestCacheFile   = "manifest-cache.json"
	feedCacheFile       = "feed-cache.json"
	githubDownloadBase  = "https://github.com"
	maxRateLimitErrBody = 4096
)

var (
	errManifestUnavailable = errors.New("signed host manifest unavailable")
	errManifestMiss        = errors.New("requested version not in host manifest")
)

// RateLimitError reports a GitHub API rate limit (either freshly observed or
// enforced locally from the shared cooldown window without hitting the network).
type RateLimitError struct {
	Status     int
	WaitUntil  time.Time
	Remaining  int
	Limit      int
	ResetAt    time.Time
	RetryAfter time.Duration
	Reason     string
	Cached     bool
}

func (e *RateLimitError) Error() string {
	if e.Cached {
		return fmt.Sprintf("GitHub API rate limit cooldown active until %s", e.WaitUntil.UTC().Format(time.RFC3339))
	}
	return fmt.Sprintf("GitHub API rate limited (HTTP %d, reason=%s), retry after %s", e.Status, e.Reason, e.WaitUntil.UTC().Format(time.RFC3339))
}

// ManifestURLFromEnv returns the configured static host manifest URL.
// Setting GODBOT_UPDATE_MANIFEST_URL to "off", "none", "0" or "false" disables
// the static manifest. When unset, DefaultManifestURL is used only against the
// default GitHub API outside isolated tests (GODBOT_TEST=1).
func ManifestURLFromEnv(api string) string {
	raw, set := os.LookupEnv("GODBOT_UPDATE_MANIFEST_URL")
	if set {
		value := strings.TrimSpace(raw)
		switch strings.ToLower(value) {
		case "", "off", "none", "0", "false":
			return ""
		}
		if updateAPIURL.MatchString(value) {
			return value
		}
		return ""
	}
	if api == DefaultAPI && os.Getenv("GODBOT_TEST") != "1" {
		return DefaultManifestURL
	}
	return ""
}

// TokenFromEnv returns an optional GitHub API token for CLI and installer runs.
func TokenFromEnv() string {
	for _, key := range []string{"GH_TOKEN", "GITHUB_TOKEN"} {
		if value := strings.TrimSpace(os.Getenv(key)); value != "" {
			return value
		}
	}
	return ""
}

type hostManifest struct {
	Schema     string             `json:"schema"`
	Repo       string             `json:"repo"`
	UpdatedAt  string             `json:"updatedAt"`
	Stable     *hostManifestEntry `json:"stable,omitempty"`
	Prerelease *hostManifestEntry `json:"prerelease,omitempty"`
}

type hostManifestEntry struct {
	Version    string                       `json:"version"`
	Tag        string                       `json:"tag"`
	Prerelease bool                         `json:"prerelease"`
	Notes      string                       `json:"notes,omitempty"`
	Sums       string                       `json:"sums"`
	Sig        string                       `json:"sig"`
	SumsURL    string                       `json:"sumsUrl"`
	SigURL     string                       `json:"sigUrl"`
	Assets     map[string]hostManifestAsset `json:"assets"`
}

type hostManifestAsset struct {
	Name   string `json:"name"`
	URL    string `json:"url"`
	Size   int64  `json:"size"`
	SHA256 string `json:"sha256"`
}

type manifestCache struct {
	URL       string       `json:"url"`
	ETag      string       `json:"etag,omitempty"`
	CheckedAt int64        `json:"checkedAt,omitempty"`
	Manifest  hostManifest `json:"manifest"`
}

type feedCache struct {
	URL      string    `json:"url"`
	ETag     string    `json:"etag,omitempty"`
	CachedAt int64     `json:"cachedAt,omitempty"`
	Releases []release `json:"releases"`
}

type lookupMeta struct {
	source string
	obs    ghlimit.Observation
}

func (c Config) manifestCachePath() string {
	if c.Home == "" {
		return ""
	}
	return filepath.Join(c.versions(), manifestCacheFile)
}

func (c Config) feedCachePath() string {
	if c.Home == "" {
		return ""
	}
	return filepath.Join(c.versions(), feedCacheFile)
}

func (c Config) readManifestCache(targetURL string) *manifestCache {
	path := c.manifestCachePath()
	if path == "" {
		return nil
	}
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil
	}
	var cached manifestCache
	if json.Unmarshal(raw, &cached) != nil || cached.URL != targetURL || cached.Manifest.Schema != hostManifestSchema {
		return nil
	}
	return &cached
}

func (c Config) writeManifestCache(cached manifestCache) {
	path := c.manifestCachePath()
	if path == "" {
		return
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return
	}
	_ = writeUpdateJSON(path, cached)
}

func (c Config) readFeedCache(targetURL string) *feedCache {
	path := c.feedCachePath()
	if path == "" {
		return nil
	}
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil
	}
	var cached feedCache
	if json.Unmarshal(raw, &cached) != nil || cached.URL != targetURL || cached.Releases == nil {
		return nil
	}
	return &cached
}

func (c Config) writeFeedCache(cached feedCache) {
	path := c.feedCachePath()
	if path == "" {
		return
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return
	}
	_ = writeUpdateJSON(path, cached)
}

func (c Config) allowManifestAssetURL(raw string) bool {
	u, err := url.Parse(strings.TrimSpace(raw))
	if err != nil || u.Host == "" || u.User != nil {
		return false
	}
	if strings.EqualFold(u.Scheme, "https") {
		return true
	}
	if strings.EqualFold(u.Scheme, "http") {
		manifestURL, merr := url.Parse(c.ManifestURL)
		return merr == nil && strings.EqualFold(manifestURL.Scheme, "http")
	}
	return false
}

func (c Config) findFromManifest(ctx context.Context, want string) (*Candidate, error) {
	if c.ManifestURL == "" {
		return nil, errManifestUnavailable
	}
	cached := c.readManifestCache(c.ManifestURL)
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.ManifestURL, nil)
	if err != nil {
		return nil, fmt.Errorf("%w: %v", errManifestUnavailable, err)
	}
	req.Header.Set("Accept", "application/json")
	req.Header.Set("User-Agent", "godbot-updater")
	if cached != nil && cached.ETag != "" {
		req.Header.Set("If-None-Match", cached.ETag)
	}
	res, err := c.httpClient().Do(req)
	if err != nil {
		return nil, fmt.Errorf("%w: %v", errManifestUnavailable, err)
	}
	defer res.Body.Close()

	var manifest hostManifest
	switch res.StatusCode {
	case http.StatusNotModified:
		if cached == nil {
			return nil, fmt.Errorf("%w: 304 without cached manifest", errManifestUnavailable)
		}
		manifest = cached.Manifest
	case http.StatusOK:
		data, err := io.ReadAll(io.LimitReader(res.Body, maxSmallAsset+1))
		if err != nil || int64(len(data)) > maxSmallAsset {
			return nil, fmt.Errorf("%w: unreadable manifest response", errManifestUnavailable)
		}
		if err := json.Unmarshal(data, &manifest); err != nil || manifest.Schema != hostManifestSchema {
			return nil, fmt.Errorf("%w: invalid host manifest", errManifestUnavailable)
		}
		if manifest.Repo != "" && !strings.EqualFold(manifest.Repo, Repo) {
			return nil, fmt.Errorf("%w: manifest repo %q does not match %q", errManifestUnavailable, manifest.Repo, Repo)
		}
		c.writeManifestCache(manifestCache{
			URL:       c.ManifestURL,
			ETag:      strings.TrimSpace(res.Header.Get("ETag")),
			CheckedAt: c.now().UnixMilli(),
			Manifest:  manifest,
		})
	default:
		return nil, fmt.Errorf("%w: HTTP %d", errManifestUnavailable, res.StatusCode)
	}

	var entries []*hostManifestEntry
	if manifest.Stable != nil {
		entries = append(entries, manifest.Stable)
	}
	if manifest.Prerelease != nil && (c.Prerelease || (want != "" && CleanVersion(manifest.Prerelease.Version) == want)) {
		entries = append(entries, manifest.Prerelease)
	}
	var chosen *hostManifestEntry
	for _, entry := range entries {
		ver := CleanVersion(entry.Version)
		if ver == "" || entry.Tag != "v"+ver {
			continue
		}
		isPre := entry.Prerelease || strings.Contains(ver, "-")
		if isPre && !c.Prerelease && want == "" {
			continue
		}
		if want != "" {
			if ver == want {
				chosen = entry
				break
			}
			continue
		}
		if chosen == nil || Newer(ver, CleanVersion(chosen.Version)) {
			chosen = entry
		}
	}
	if chosen == nil {
		if want != "" {
			return nil, errManifestMiss
		}
		return nil, nil
	}

	ver := CleanVersion(chosen.Version)
	platformKey := c.GOOS + "-" + c.GOARCH
	archiveName := ArchiveName(ver, c.GOOS, c.GOARCH)
	pa, ok := chosen.Assets[platformKey]
	if !ok || pa.Name != archiveName || !c.allowManifestAssetURL(pa.URL) {
		return nil, fmt.Errorf("%w: manifest has no usable asset for %s", errManifestUnavailable, platformKey)
	}
	sumsBytes := []byte(chosen.Sums)
	sigBytes := []byte(chosen.Sig)
	if len(sumsBytes) == 0 || len(sigBytes) == 0 {
		return nil, fmt.Errorf("%w: manifest entry missing signed SHA256SUMS", errManifestUnavailable)
	}
	if len(c.Keys) > 0 {
		signedHash, err := VerifySums(c.Keys, sumsBytes, sigBytes, archiveName)
		if err != nil {
			return nil, err
		}
		if d := strings.ToLower(strings.TrimSpace(pa.SHA256)); d != "" && d != signedHash {
			return nil, fmt.Errorf("%w: manifest digest for %s disagrees with signed SHA256SUMS", ErrRefused, archiveName)
		}
		pa.SHA256 = signedHash
	}
	sumsURL := chosen.SumsURL
	sigURL := chosen.SigURL
	if sumsURL != "" && !c.allowManifestAssetURL(sumsURL) {
		sumsURL = ""
	}
	if sigURL != "" && !c.allowManifestAssetURL(sigURL) {
		sigURL = ""
	}
	cand := &Candidate{
		Version: ver,
		Tag:     chosen.Tag,
		Notes:   chosen.Notes,
		archive: asset{
			Name:   pa.Name,
			State:  "uploaded",
			URL:    pa.URL,
			Size:   pa.Size,
			Digest: "sha256:" + strings.ToLower(strings.TrimSpace(pa.SHA256)),
		},
		sums:      asset{Name: sumsName, URL: sumsURL},
		sig:       asset{Name: sigName, URL: sigURL},
		sumsBytes: sumsBytes,
		sigBytes:  sigBytes,
		source:    "manifest",
	}
	return cand, nil
}

// findDirect resolves an exact version directly through github.com's public
// release download URLs without consuming api.github.com quota.
func (c Config) findDirect(ctx context.Context, repo, version string) (*Candidate, error) {
	ver := CleanVersion(version)
	if ver == "" {
		return nil, nil
	}
	tag := "v" + ver
	base := c.downloadBase() + "/" + repo + "/releases/download/" + tag + "/"
	sumsURL := base + sumsName
	sigURL := base + sigName
	archiveName := ArchiveName(ver, c.GOOS, c.GOARCH)
	archiveURL := base + archiveName

	sums, err := c.get(ctx, sumsURL, maxSmallAsset)
	if err != nil {
		return nil, err
	}
	sig, err := c.get(ctx, sigURL, maxSmallAsset)
	if err != nil {
		return nil, err
	}
	digest := ""
	if len(c.Keys) > 0 {
		digest, err = VerifySums(c.Keys, sums, sig, archiveName)
		if err != nil {
			return nil, err
		}
	}
	cand := &Candidate{
		Version: ver,
		Tag:     tag,
		archive: asset{
			Name:   archiveName,
			State:  "uploaded",
			URL:    archiveURL,
			Digest: func() string { if digest != "" { return "sha256:" + digest }; return "" }(),
		},
		sums:      asset{Name: sumsName, URL: sumsURL},
		sig:       asset{Name: sigName, URL: sigURL},
		sumsBytes: sums,
		sigBytes:  sig,
		source:    "direct",
	}
	return cand, nil
}

func (c Config) downloadBase() string {
	if c.DownloadBase != "" {
		return strings.TrimRight(c.DownloadBase, "/")
	}
	return githubDownloadBase
}

func (c Config) now() time.Time {
	if c.Now != nil {
		return c.Now()
	}
	return time.Now()
}

func (c Config) httpClient() *http.Client {
	if c.Client != nil {
		return c.Client
	}
	return &http.Client{Timeout: 10 * time.Minute}
}

func (c Config) rateLimiter() *ghlimit.Coordinator {
	if c.RateLimit != nil {
		return c.RateLimit
	}
	if c.Home == "" {
		return nil
	}
	return ghlimit.New(c.Home)
}

func (c Config) apiScope() string {
	if strings.TrimSpace(c.Token) != "" {
		return ghlimit.ScopeAuth
	}
	return ghlimit.ScopePublic
}

func (c Config) logf(level, text string, fields map[string]any) {
	if c.Log != nil {
		c.Log(level, text, fields)
	}
}

func randomDuration(minD, maxD time.Duration) time.Duration {
	if maxD <= minD {
		return minD
	}
	span := uint64(maxD - minD)
	var b [8]byte
	if _, err := rand.Read(b[:]); err != nil {
		return minD + (maxD-minD)/2
	}
	return minD + time.Duration(binary.LittleEndian.Uint64(b[:])%(span+1))
}

func (c Config) getAPI(ctx context.Context, rawURL string, limit int64, etag string) (data []byte, newETag string, notModified bool, obs ghlimit.Observation, err error) {
	coord := c.rateLimiter()
	scope := c.apiScope()
	now := c.now()
	if waitUntil, allowed := coord.Allow(scope, now); !allowed {
		rl := &RateLimitError{WaitUntil: waitUntil, Reason: "cooldown", Cached: true}
		c.logf("info", "GitHub update check skipped during rate-limit cooldown", map[string]any{
			"source":    "github-api",
			"scope":     scope,
			"waitUntil": waitUntil.UTC().Format(time.RFC3339),
			"cached":    true,
		})
		return nil, "", false, ghlimit.Observation{Scope: scope, RateLimited: true, WaitUntil: waitUntil, Reason: "cooldown"}, rl
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodGet, rawURL, nil)
	if err != nil {
		return nil, "", false, obs, err
	}
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("User-Agent", "godbot-updater")
	if etag != "" {
		req.Header.Set("If-None-Match", etag)
	}
	apiHost := req.URL.Host
	if token := strings.TrimSpace(c.Token); token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}

	baseClient := c.httpClient()
	client := *baseClient
	origRedirect := baseClient.CheckRedirect
	client.CheckRedirect = func(next *http.Request, via []*http.Request) error {
		if next.URL.Host != apiHost {
			next.Header.Del("Authorization")
		}
		if origRedirect != nil {
			return origRedirect(next, via)
		}
		if len(via) >= 10 {
			return errors.New("stopped after 10 redirects")
		}
		return nil
	}

	res, err := client.Do(req)
	if err != nil {
		return nil, "", false, obs, err
	}
	defer res.Body.Close()

	if res.StatusCode == http.StatusNotModified {
		obs = coord.Observe(scope, res.StatusCode, res.Header, c.now())
		if obs.LowWater {
			fields := obs.LogFields()
			fields["source"] = "github-api"
			c.logf("warn", "GitHub API quota approaching limit", fields)
		}
		return nil, strings.TrimSpace(res.Header.Get("ETag")), true, obs, nil
	}

	if res.StatusCode != http.StatusOK {
		errBody, _ := io.ReadAll(io.LimitReader(res.Body, maxRateLimitErrBody))
		obs = coord.ObserveHTTP(scope, res.StatusCode, res.Header, errBody, c.now())
		fields := obs.LogFields()
		fields["source"] = "github-api"
		if obs.RateLimited {
			c.logf("warn", "GitHub update check rate limited", fields)
			return nil, "", false, obs, &RateLimitError{
				Status:     res.StatusCode,
				WaitUntil:  obs.WaitUntil,
				Remaining:  obs.Remaining,
				Limit:      obs.Limit,
				ResetAt:    obs.ResetAt,
				RetryAfter: obs.RetryAfter,
				Reason:     obs.Reason,
			}
		}
		c.logf("warn", "GitHub update check returned HTTP error", fields)
		return nil, "", false, obs, &httpStatusError{url: rawURL, code: res.StatusCode}
	}

	obs = coord.Observe(scope, res.StatusCode, res.Header, c.now())
	if obs.LowWater {
		fields := obs.LogFields()
		fields["source"] = "github-api"
		c.logf("warn", "GitHub API quota approaching limit", fields)
	}
	data, err = io.ReadAll(io.LimitReader(res.Body, limit+1))
	if err != nil {
		return nil, "", false, obs, err
	}
	if int64(len(data)) > limit {
		return nil, "", false, obs, fmt.Errorf("GET %s: more than %d bytes", rawURL, limit)
	}
	return data, strings.TrimSpace(res.Header.Get("ETag")), false, obs, nil
}

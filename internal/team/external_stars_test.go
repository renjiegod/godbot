package team

import (
	"context"
	"io"
	"net/http"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/renjiegod/godbot/internal/ghlimit"
)

type starsTransport func(*http.Request) (*http.Response, error)

func (fn starsTransport) RoundTrip(r *http.Request) (*http.Response, error) { return fn(r) }

func TestRepoStarsNegativeCacheETagAndSharedRateLimit(t *testing.T) {
	now := time.Date(2026, 12, 22, 14, 0, 0, 0, time.UTC)
	coord := ghlimit.New(t.TempDir())
	coord.Jitter = func(minD, _ time.Duration) time.Duration { return minD }

	calls := 0
	mode := "403"
	svc := &Service{
		config: Config{
			Version: "2.0.20",
			Now:     func() time.Time { return now },
			External: ExternalReads{
				RepoStarsURL: "https://api.github.com/repos/renjiegod/godbot",
				RateLimit:    coord,
				Client: &http.Client{
					Transport: starsTransport(func(r *http.Request) (*http.Response, error) {
						calls++
						switch mode {
						case "403":
							return &http.Response{
								StatusCode: http.StatusForbidden,
								Header: http.Header{
									"X-RateLimit-Remaining": {"0"},
									"X-RateLimit-Reset":     {strconv.FormatInt(now.Add(20*time.Minute).Unix(), 10)},
								},
								Body: io.NopCloser(strings.NewReader(`{"message":"rate limit"}`)),
							}, nil
						case "ok":
							h := http.Header{}
							h.Set("ETag", `"stars-1"`)
							return &http.Response{
								StatusCode: http.StatusOK,
								Header:     h,
								Body:       io.NopCloser(strings.NewReader(`{"stargazers_count":42}`)),
							}, nil
						case "304":
							if r.Header.Get("If-None-Match") != `"stars-1"` {
								t.Fatalf("expected If-None-Match header, got %q", r.Header.Get("If-None-Match"))
							}
							h := http.Header{}
							h.Set("ETag", `"stars-1"`)
							return &http.Response{
								StatusCode: http.StatusNotModified,
								Header:     h,
								Body:       io.NopCloser(strings.NewReader("")),
							}, nil
						default:
							return &http.Response{
								StatusCode: http.StatusInternalServerError,
								Header:     http.Header{},
								Body:       io.NopCloser(strings.NewReader("")),
							}, nil
						}
					}),
				},
			},
		},
	}
	v := &readView{ctx: context.Background()}

	// First call gets 403 rate limit -> negative cache + shared cooldown stop immediate retry.
	reply := svc.repoStars(v)
	if !reply.OK || reply.Value == nil || *reply.Value != nil || calls != 1 {
		t.Fatalf("first call: %+v calls=%d", reply, calls)
	}
	reply = svc.repoStars(v)
	if !reply.OK || reply.Value == nil || *reply.Value != nil || calls != 1 {
		t.Fatalf("second call during cooldown should not hit network: %+v calls=%d", reply, calls)
	}
	if _, ok := coord.Allow(ghlimit.ScopePublic, now.Add(5*time.Minute)); ok {
		t.Fatal("repoStars 403 should arm shared public cooldown")
	}

	// After cooldown expires, 200 populates stars + ETag.
	now = now.Add(25 * time.Minute)
	mode = "ok"
	reply = svc.repoStars(v)
	if !reply.OK || reply.Value == nil || *reply.Value != int64(42) || calls != 2 {
		t.Fatalf("ok call: %+v calls=%d", reply, calls)
	}

	// After 1 hour TTL, sends If-None-Match and 304 refreshes cache without losing count.
	now = now.Add(61 * time.Minute)
	mode = "304"
	reply = svc.repoStars(v)
	if !reply.OK || reply.Value == nil || *reply.Value != int64(42) || calls != 3 {
		t.Fatalf("304 refresh: %+v calls=%d", reply, calls)
	}
}

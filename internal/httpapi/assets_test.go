package httpapi

import (
	"bytes"
	"compress/gzip"
	"io"
	"net/http"
	"net/http/httptest"
	"strconv"
	"strings"
	"testing"
)

func TestEmbeddedWebAssetRepresentations(t *testing.T) {
	s := &Server{}
	request := func(method, path, encoding, validator, byteRange string) *httptest.ResponseRecorder {
		t.Helper()
		r := httptest.NewRequest(method, path, nil)
		r.Header.Set("Accept-Encoding", encoding)
		r.Header.Set("If-None-Match", validator)
		r.Header.Set("Range", byteRange)
		w := httptest.NewRecorder()
		s.serveWeb(w, r)
		return w
	}
	const app = "/assets/app.js"
	identity := request(http.MethodGet, app, "", "", "")
	compressed := request(http.MethodGet, app, "br, gzip", "", "")
	if identity.Code != http.StatusOK || compressed.Code != http.StatusOK {
		t.Fatalf("identity status %d and gzip status %d", identity.Code, compressed.Code)
	}
	if identity.Header().Get("Content-Encoding") != "" || compressed.Header().Get("Content-Encoding") != "gzip" ||
		compressed.Header().Get("Content-Type") != identity.Header().Get("Content-Type") {
		t.Fatalf("unexpected representation headers: %v and %v", identity.Header(), compressed.Header())
	}
	reader, err := gzip.NewReader(bytes.NewReader(compressed.Body.Bytes()))
	if err != nil {
		t.Fatal(err)
	}
	body, err := io.ReadAll(reader)
	if err != nil {
		t.Fatal(err)
	}
	if err := reader.Close(); err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(identity.Body.Bytes(), body) || compressed.Body.Len() >= len(body) {
		t.Fatal("gzip did not produce a smaller representation of the same asset")
	}
	identityTag := identity.Header().Get("ETag")
	gzipTag := compressed.Header().Get("ETag")
	if identityTag == "" || gzipTag == "" || identityTag == gzipTag {
		t.Fatalf("expected separate strong validators, got %q and %q", identityTag, gzipTag)
	}
	for _, format := range []struct {
		encoding string
		tag      string
		body     []byte
	}{
		{"", identityTag, identity.Body.Bytes()},
		{"gzip", gzipTag, compressed.Body.Bytes()},
	} {
		h := request(http.MethodHead, app, format.encoding, "", "")
		if h.Code != http.StatusOK || h.Header().Get("ETag") != format.tag ||
			h.Header().Get("Vary") != "Accept-Encoding" || h.Body.Len() != 0 ||
			h.Header().Get("Content-Length") != strconv.Itoa(len(format.body)) {
			t.Fatalf("unexpected HEAD for %q: %d %v", format.encoding, h.Code, h.Header())
		}
		matching := request(http.MethodGet, app, format.encoding, format.tag, "")
		if matching.Code != http.StatusNotModified || matching.Header().Get("ETag") != format.tag ||
			matching.Header().Get("Vary") != "Accept-Encoding" || matching.Body.Len() != 0 {
			t.Fatalf("unexpected conditional GET for %q: %d %v", format.encoding, matching.Code, matching.Header())
		}
		partial := request(http.MethodGet, app, format.encoding, "", "bytes=0-3")
		if partial.Code != http.StatusPartialContent ||
			partial.Header().Get("Content-Range") != "bytes 0-3/"+strconv.Itoa(len(format.body)) ||
			partial.Header().Get("Content-Length") != "4" || !bytes.Equal(partial.Body.Bytes(), format.body[:4]) {
			t.Fatalf("unexpected range for %q: %d %v", format.encoding, partial.Code, partial.Header())
		}
	}
	notMatching := request(http.MethodGet, app, "gzip", identityTag, "")
	if notMatching.Code != http.StatusOK || notMatching.Header().Get("ETag") != gzipTag {
		t.Fatalf("identity validator matched gzip representation: %d", notMatching.Code)
	}
	preferIdentity := request(http.MethodGet, app, "GZIP;q=0, *;q=1", "", "")
	if preferIdentity.Code != http.StatusOK || preferIdentity.Header().Get("ETag") != identityTag {
		t.Fatalf("gzip q=0 did not select identity: %d %v", preferIdentity.Code, preferIdentity.Header())
	}
	multiple := request(http.MethodGet, app, "gzip", "", "bytes=0-1,3-4")
	if multiple.Code != http.StatusPartialContent || multiple.Header().Get("ETag") != identityTag ||
		!strings.HasPrefix(multiple.Header().Get("Content-Type"), "multipart/byteranges;") ||
		multiple.Header().Get("Content-Encoding") != "" {
		t.Fatalf("unexpected multipart range: %d %v", multiple.Code, multiple.Header())
	}
	gzipOnly := request(http.MethodGet, app, "gzip, identity;q=0", "", "bytes=0-1,3-4")
	if gzipOnly.Code != http.StatusOK || gzipOnly.Header().Get("ETag") != gzipTag ||
		!bytes.Equal(gzipOnly.Body.Bytes(), compressed.Body.Bytes()) {
		t.Fatalf("unexpected gzip-only multipart fallback: %d %v", gzipOnly.Code, gzipOnly.Header())
	}
	redirect := request(http.MethodGet, "/index.html", "gzip", "", "")
	if redirect.Code != http.StatusMovedPermanently || redirect.Header().Get("Location") != "./" {
		t.Fatalf("the index redirect changed: %d %v", redirect.Code, redirect.Header())
	}
}

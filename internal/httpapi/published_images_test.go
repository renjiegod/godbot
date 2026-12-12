package httpapi

import (
	"bytes"
	"image"
	"image/png"
	"net/http"
	"net/http/httptest"
	"os"
	"path"
	"path/filepath"
	"strconv"
	"testing"

	"github.com/renjiegod/godbot/internal/publishedimage"
)

func TestPublishedChatImage(t *testing.T) {
	home, sources := t.TempDir(), t.TempDir()
	var original bytes.Buffer
	if err := png.Encode(&original, image.NewRGBA(image.Rect(0, 0, 8, 6))); err != nil {
		t.Fatal(err)
	}
	for _, name := range []string{"pc-main-switch-zh.png", "neighbor.png"} {
		if err := os.WriteFile(filepath.Join(sources, name), original.Bytes(), 0600); err != nil {
			t.Fatal(err)
		}
	}
	sourcePath := filepath.Join(sources, "pc-main-switch-zh.png")
	imageURL, err := publishedimage.Publish(home, sourcePath)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.Remove(sourcePath); err != nil {
		t.Fatal(err)
	}

	s, login := authServer(t)
	s.HandlePublishedImages(home)
	request := func(method, url, origin string, cookie *http.Cookie) *httptest.ResponseRecorder {
		req := httptest.NewRequest(method, url, nil)
		if cookie != nil {
			req.AddCookie(cookie)
		}
		if origin != "" {
			req.Header.Set("Origin", origin)
		}
		w := httptest.NewRecorder()
		s.ServeHTTP(w, req)
		return w
	}
	url := s.origin + imageURL
	if got := request("GET", url, "", nil).Code; got != http.StatusUnauthorized {
		t.Fatalf("without owner cookie: %d", got)
	}
	cookies := request("GET", login, "", nil).Result().Cookies()
	if len(cookies) != 1 {
		t.Fatal("owner sign-in did not issue one session cookie")
	}
	cookie := cookies[0]
	if got := request("GET", url, "http://other.test", cookie).Code; got != http.StatusForbidden {
		t.Fatalf("foreign origin: %d", got)
	}
	if got := request("GET", s.origin+path.Join(path.Dir(imageURL), "neighbor.png"), "", cookie).Code; got != http.StatusNotFound {
		t.Fatalf("unpublished neighbor: %d", got)
	}
	for _, method := range []string{"GET", "HEAD"} {
		w := request(method, url, "", cookie)
		headers := w.Header()
		if w.Code != http.StatusOK || headers.Get("Content-Type") != "image/png" ||
			headers.Get("Content-Length") != strconv.Itoa(original.Len()) ||
			headers.Get("Cache-Control") != "private, no-store" || headers.Get("X-Content-Type-Options") != "nosniff" {
			t.Fatalf("%s: %d, headers %v", method, w.Code, headers)
		}
		if method == "GET" && !bytes.Equal(w.Body.Bytes(), original.Bytes()) || method == "HEAD" && w.Body.Len() != 0 {
			t.Fatalf("%s: unexpected body", method)
		}
	}
}

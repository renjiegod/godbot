package httpapi

import (
	"crypto/sha256"
	"embed"
	"encoding/hex"
	"io/fs"
	"net/http"
	"strings"
	"time"

	"github.com/renjiegod/godbot/internal/publishedimage"
)

//go:embed web
var web embed.FS

var webAssets, _ = fs.Sub(web, "web")

// HandlePublishedImages registers the owner's published image snapshots on the
// workbench listener. An existing chat link keeps its original /tmp URL.
func (s *Server) HandlePublishedImages(homeDir string) {
	s.mux.HandleFunc("GET /tmp/{path...}", s.withSession(func(w http.ResponseWriter, r *http.Request) {
		file, mime, err := publishedimage.Open(homeDir, r.URL.Path)
		if err != nil {
			http.NotFound(w, r)
			return
		}
		defer file.Close()
		w.Header().Set("Cache-Control", "private, no-store")
		w.Header().Set("Content-Type", mime)
		http.ServeContent(w, r, r.URL.Path, time.Time{}, file)
	}))
}

// AssetsHash identifies the embedded web tree, including entry and all assets.
func AssetsHash() string {
	hash := sha256.New()
	_ = fs.WalkDir(webAssets, ".", func(path string, item fs.DirEntry, err error) error {
		if err != nil || item.IsDir() {
			return err
		}
		body, err := fs.ReadFile(webAssets, path)
		if err != nil {
			return err
		}
		hash.Write([]byte(path))
		hash.Write([]byte{0})
		digest := sha256.Sum256(body)
		hash.Write(digest[:])
		return nil
	})
	return hex.EncodeToString(hash.Sum(nil))
}

func (s *Server) serveWeb(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path == "/api" || strings.HasPrefix(r.URL.Path, "/api/") ||
		r.URL.Path == "/share" || strings.HasPrefix(r.URL.Path, "/share/") {
		http.NotFound(w, r)
		return
	}
	if (r.URL.Path == "/" || r.URL.Path == "/login") && r.URL.Query().Has("token") {
		s.login(w, r)
		return
	}
	if r.Method != http.MethodGet && r.Method != http.MethodHead {
		w.Header().Set("Allow", "GET, HEAD")
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}
	name := strings.TrimPrefix(r.URL.Path, "/")
	if name == "" || name == "login" {
		name = "index.html"
	}
	if !fs.ValidPath(name) {
		http.NotFound(w, r)
		return
	}
	info, err := fs.Stat(webAssets, name)
	if err != nil || !info.Mode().IsRegular() {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Cache-Control", "no-cache")
	http.ServeFileFS(w, r, webAssets, name)
}

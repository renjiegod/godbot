package httpapi

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"embed"
	"encoding/hex"
	"io/fs"
	"mime"
	"net/http"
	"path"
	"strconv"
	"strings"
	"sync"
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

type webAsset struct {
	etag string
	gzip func() compressedAsset
}

type compressedAsset struct {
	body []byte
	etag string
}

type webManifest struct {
	hash  string
	files map[string]webAsset
}

var embeddedWeb = sync.OnceValue(func() webManifest {
	hash := sha256.New()
	files := make(map[string]webAsset)
	_ = fs.WalkDir(webAssets, ".", func(name string, item fs.DirEntry, err error) error {
		if err != nil || !item.Type().IsRegular() {
			return err
		}
		body, err := fs.ReadFile(webAssets, name)
		if err != nil {
			return err
		}
		hash.Write([]byte(name))
		hash.Write([]byte{0})
		digest := sha256.Sum256(body)
		hash.Write(digest[:])
		asset := webAsset{etag: assetETag(digest)}
		switch path.Ext(name) {
		case ".js", ".css", ".html", ".svg":
			asset.gzip = sync.OnceValue(func() compressedAsset { return gzipWebAsset(name) })
		}
		files[name] = asset
		return nil
	})
	return webManifest{hash: hex.EncodeToString(hash.Sum(nil)), files: files}
})

func assetETag(digest [sha256.Size]byte) string {
	return `"` + hex.EncodeToString(digest[:]) + `"`
}

func gzipWebAsset(name string) compressedAsset {
	body, err := fs.ReadFile(webAssets, name)
	if err != nil {
		return compressedAsset{}
	}
	var buffer bytes.Buffer
	writer := gzip.NewWriter(&buffer)
	_, writeErr := writer.Write(body)
	closeErr := writer.Close()
	if writeErr != nil || closeErr != nil {
		return compressedAsset{}
	}
	compressed := buffer.Bytes()
	return compressedAsset{compressed, assetETag(sha256.Sum256(compressed))}
}

func acceptedWebEncodings(header string) (gzip, identity float64) {
	qualities := make(map[string]float64)
	for _, value := range strings.Split(header, ",") {
		coding, params, err := mime.ParseMediaType(strings.TrimSpace(value))
		if err != nil {
			continue
		}
		quality := float64(1)
		if q, ok := params["q"]; ok {
			quality, err = strconv.ParseFloat(q, 64)
			if err != nil || !(quality >= 0 && quality <= 1) {
				quality = 0
			}
		}
		qualities[coding] = quality
	}
	gzip, explicitGzip := qualities["gzip"]
	if !explicitGzip {
		gzip = qualities["*"]
	}
	identity, explicitIdentity := qualities["identity"]
	if !explicitIdentity {
		if wildcard, ok := qualities["*"]; !ok || wildcard != 0 {
			identity = 1
		}
	}
	return gzip, identity
}

// AssetsHash identifies the embedded web tree, including entry and all assets.
func AssetsHash() string { return embeddedWeb().hash }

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
	asset, found := embeddedWeb().files[name]
	if !found {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Cache-Control", "no-cache")
	// Keep ServeFileFS's canonical redirect for an explicit index.html.
	if asset.gzip != nil && !strings.HasSuffix(r.URL.Path, "/index.html") {
		w.Header().Add("Vary", "Accept-Encoding")
		gzip, identity := acceptedWebEncodings(strings.Join(r.Header.Values("Accept-Encoding"), ","))
		multipartRange := strings.Contains(r.Header.Get("Range"), ",")
		// ServeContent's multipart envelope is not gzip-encoded. Use identity
		// for multipart ranges, or send the full encoded body when identity is refused.
		if gzip > 0 && gzip >= identity && (!multipartRange || identity == 0) {
			if compressed := asset.gzip(); compressed.body != nil {
				w.Header().Set("Content-Encoding", "gzip")
				w.Header().Set("Content-Type", mime.TypeByExtension(path.Ext(name)))
				w.Header().Set("Content-Length", strconv.Itoa(len(compressed.body)))
				w.Header().Set("ETag", compressed.etag)
				if multipartRange {
					r = r.Clone(r.Context())
					r.Header.Del("Range")
				}
				http.ServeContent(w, r, name, time.Time{}, bytes.NewReader(compressed.body))
				return
			}
		}
		if identity == 0 {
			http.Error(w, "No acceptable content encoding", http.StatusNotAcceptable)
			return
		}
	}
	w.Header().Set("ETag", asset.etag)
	http.ServeFileFS(w, r, webAssets, name)
}

package team

import (
	"crypto/sha256"
	"fmt"
	"net/url"
	"os"
	"strings"

	"github.com/yuin/goldmark"
	"github.com/yuin/goldmark/ast"
	"github.com/yuin/goldmark/text"
)

// A page can belong to a different part from the thread head. Keep the exact
// source part and sequence with the message, without sending workspace paths.
func workbenchChatFiles(row, item object, part string, publicText func(string) string) {
	var files []object
	for _, file := range objects(item["files"]) {
		if ref := workbenchFileRef(file, part); ref != nil {
			ref["name"] = publicText(fileName(str(file["name"])))
			ref["bytes"] = number(file["bytes"])
			files = append(files, ref)
		} else if file["sessionId"] == part && file["seq"] != nil && file["index"] != nil {
			files = append(files, object{"presentedSeq": file["seq"], "index": file["index"], "name": publicText(fileName(str(file["name"])))})
		}
	}
	if len(files) > 0 {
		row["files"] = files
	}
	var pictures []object
	for _, image := range objects(item["imageRefs"]) {
		if ref := workbenchFileRef(image, part); ref != nil {
			pictures = append(pictures, ref)
		}
	}
	if len(pictures) > 0 {
		row["imageRefs"] = pictures
	}
	markdown := str(row["text"])
	links := (item["kind"] == "bot" || item["kind"] == "post") &&
		(strings.Contains(markdown, "](") || strings.Contains(markdown, "]:"))
	if row["seq"] != nil && (len(files)+len(pictures) > 0 || links) {
		row["filePart"] = part
	}
}

// Check parsed destinations, never substrings in a code sample, a tool's
// output or a user-supplied message. Decode a URL path exactly once.
func workbenchLinkPath(href string) string {
	u, err := url.Parse(href)
	if err != nil || u.Opaque != "" || u.User != nil || u.Scheme != "" && u.Scheme != "file" ||
		u.Host != "" && (u.Scheme != "file" || u.Host != "localhost") ||
		strings.HasPrefix(u.Path, "//") || strings.HasPrefix(u.Path, "/tmp/") ||
		strings.ContainsAny(u.Path, "\x00\r\n\\") {
		return ""
	}
	for component := range strings.SplitSeq(u.Path, "/") {
		if component == ".." {
			return ""
		}
	}
	return u.Path
}

func workbenchLinksFile(markdown, path string) bool {
	if path == "" || !strings.Contains(markdown, "]") {
		return false
	}
	doc := goldmark.DefaultParser().Parse(text.NewReader([]byte(markdown)))
	found := false
	_ = ast.Walk(doc, func(node ast.Node, entering bool) (ast.WalkStatus, error) {
		if entering {
			switch link := node.(type) {
			case *ast.Link:
				found = workbenchLinkPath(string(link.Destination)) == path
			case *ast.Image:
				found = workbenchLinkPath(string(link.Destination)) == path
			}
		}
		if found {
			return ast.WalkStop, nil
		}
		return ast.WalkContinue, nil
	})
	return found
}

// Reapply the conversation's visibility rules on the target for each chunk.
// The controller cannot turn a hash or a path into a general file read.
func (v *readView) workbenchChatFile(body object, publicText func(string) string) Reply {
	part := str(body["sessionId"])
	seq, saved := integer(body["seq"])
	offset, valid := integer(body["offset"])
	if !saved || seq < 0 || seq >= 1<<53 || !valid || offset < 0 || offset > 0 && str(body["version"]) == "" {
		return Failure("bot/invalid", "Invalid file position")
	}
	events := v.jsonRows("SELECT line FROM session_events WHERE session_id=? AND seq=?", part, seq)
	if len(events) != 1 {
		return missingDownload()
	}
	ws := v.workspace()
	var items []object
	room := ws.roomOf(part)
	if room != nil {
		items = v.roomItems(events, room, part, false)
	} else {
		owner := ws.ownerOf(part)
		if threadAt(botThreads(ws.entity("bots", owner)), part) == nil {
			return missingDownload()
		}
		// Migrated messages can inherit their turn from a preceding start.
		var seed int64
		if body["presentedSeq"] != nil || obj(events[0]["data"])["turn"] == nil && events[0]["type"] != "user/message" {
			events, _, seed = v.eventPage(part, seq+1)
		}
		items = v.chatItems(events, part, owner, seed, pageOptions{delegated: true, privateReplies: true})
	}
	for _, item := range items {
		if room == nil && number(item["seq"]) != seq {
			continue
		}
		switch item["kind"] {
		case "user":
			if id := str(body["attachmentId"]); id != "" {
				return v.workbenchAttachment(item, part, id, offset, body["version"], publicText)
			}
		case "bot", "post":
			path := workbenchLinkPath(str(body["path"]))
			if body["presentedSeq"] != nil {
				path = presentedPath(events, item, body)
				if path == "" {
					continue
				}
			} else if !workbenchLinksFile(publicText(str(item["text"])), path) {
				continue
			}
			file, err := v.openWorkspaceFile(part, path)
			if err != nil {
				return missingDownload()
			}
			return workbenchFileChunk(file, publicText(fileName(path)), fileMIME(path), offset, body["version"])
		}
	}
	return missingDownload()
}

func (v *readView) workbenchAttachment(item object, part, id string, offset int64, version any, publicText func(string) string) Reply {
	for _, kind := range []string{"files", "imageRefs"} {
		for _, ref := range objects(item[kind]) {
			if workbenchFileRef(ref, part) == nil || ref["attachmentId"] != id || v.home == nil {
				continue
			}
			file, err := v.home.Open(v.attachmentRef(id, kind == "files"))
			if err != nil {
				return missingDownload()
			}
			name := publicText(fileName(str(ref["name"])))
			mime := fileMIME(name)
			if ext := pictureExtension[str(ref["mime"])]; kind == "imageRefs" && ext != "" {
				mime = str(ref["mime"])
				if name == "file" {
					name = "image." + ext
				}
			}
			return workbenchFileChunk(file, name, mime, offset, version)
		}
	}
	return missingDownload()
}

func presentedPath(events []object, item, body object) string {
	seq, ok := integer(body["presentedSeq"])
	index, valid := integer(body["index"])
	if !ok || !valid || index < 0 {
		return ""
	}
	for _, ref := range objects(item["files"]) {
		if number(ref["seq"]) != seq || number(ref["index"]) != index {
			continue
		}
		for _, event := range events {
			if number(event["seq"]) == seq && event["type"] == "deliverables/presented" {
				files := objects(obj(event["data"])["files"])
				if index < int64(len(files)) {
					return str(files[index]["path"])
				}
			}
		}
	}
	return ""
}

func workbenchFileChunk(f *os.File, name, mime string, offset int64, expected any) Reply {
	defer f.Close()
	info, err := f.Stat()
	if err != nil || !info.Mode().IsRegular() {
		return missingDownload()
	}
	if info.Size() > wholeFileLimit {
		return Failure("bot/refused", "This file is too large to save here (over 16 MB)")
	}
	version := fmt.Sprintf("%x", sha256.Sum256([]byte(fileVersion(info))))
	return fileReply(f, info.Size(), offset, true, expected, version, name, mime)
}

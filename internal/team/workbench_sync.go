package team

import (
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"maps"
	"regexp"
)

const workbenchSyncCapability = "workbench-sync-v1"

const workbenchSyncMaxRows = 256

var workbenchSyncToken = regexp.MustCompile(`^[A-Za-z0-9_-]{22}$`)

// WorkbenchReadUnchanged reports whether a scoped read matched the client's snapshot.
func WorkbenchReadUnchanged(reply Reply) bool {
	return reply.OK && reply.Value != nil && yes(obj(obj(*reply.Value)["sync"])["unchanged"])
}

// WorkbenchWaited distinguishes a completed wait from an immediate conditional
// read when the tunnel cannot admit another waiter.
func WorkbenchWaited(reply Reply) Reply {
	if !WorkbenchReadUnchanged(reply) {
		return reply
	}
	sync := maps.Clone(obj(obj(*reply.Value)["sync"]))
	sync["waited"] = true
	return Success(object{"sync": sync})
}

func workbenchSyncDigest(data []byte) string {
	hash := sha256.Sum256(data)
	return base64.RawURLEncoding.EncodeToString(hash[:16])
}

// Only fingerprint the visible projection. The browser advertises the rows it
// already holds, so a different part, restart, or missing cache can use a full
// response without maintaining server-side snapshots.
func workbenchSyncReply(view, request object, chat bool) Reply {
	rows := objects(view["items"])
	if chat && len(rows) <= workbenchSyncMaxRows {
		return workbenchSyncChat(view, request, rows)
	}
	data, err := json.Marshal(view)
	if err != nil {
		return Success(view)
	}
	return workbenchSyncValue(view, request, workbenchSyncDigest(data), object{})
}

func workbenchSyncValue(view, request object, token string, sync object) Reply {
	sync["token"] = token
	if token == str(request["token"]) {
		return Success(object{"sync": object{"token": token, "unchanged": true}})
	}
	response := maps.Clone(view)
	response["sync"] = sync
	return Success(response)
}

func workbenchSyncChat(view, request object, rows []object) Reply {
	keys := make([]string, len(rows))
	sizes := make([]int, len(rows))
	for i, row := range rows {
		data, err := json.Marshal(row)
		if err != nil {
			return Success(view)
		}
		keys[i] = workbenchSyncDigest(data)
		sizes[i] = len(data) + 1
	}
	metadata := maps.Clone(view)
	delete(metadata, "items")
	data, err := json.Marshal(object{"page": metadata, "rows": keys})
	if err != nil {
		return Success(view)
	}
	token := workbenchSyncDigest(data)
	sync := object{"rows": keys}
	if token != str(request["token"]) {
		if known := workbenchSyncKnownRows(request); len(known) > 0 {
			items := []object{}
			changed := []int{}
			saved := 0
			for index, key := range keys {
				if known[key] {
					saved += sizes[index]
					continue
				}
				items = append(items, rows[index])
				changed = append(changed, index)
			}
			// Account for the delta fields and each position (at most 3 digits).
			if saved > 27+len(changed)*4 {
				sync["delta"], sync["changed"] = true, changed
				metadata["items"] = items
				return workbenchSyncValue(metadata, request, token, sync)
			}
		}
	}
	return workbenchSyncValue(view, request, token, sync)
}

func workbenchSyncKnownRows(request object) map[string]bool {
	rows := array(request["rows"])
	if len(rows) > workbenchSyncMaxRows || !workbenchSyncToken.MatchString(str(request["token"])) {
		return nil
	}
	known := make(map[string]bool, len(rows))
	for _, row := range rows {
		key := str(row)
		if !workbenchSyncToken.MatchString(key) {
			return nil
		}
		known[key] = true
	}
	return known
}

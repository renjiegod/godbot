package transfers

//lint:file-ignore ST1005 transfer messages are displayed as full sentences and used as localization keys

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"

	"github.com/renjiegod/godbot/internal/relayaccount"
)

const relayPath = "/v1/transfers/"

var relayHTTP = &http.Client{
	Timeout: 90 * time.Second,
	CheckRedirect: func(_ *http.Request, _ []*http.Request) error {
		return http.ErrUseLastResponse
	},
}

type device struct {
	ID   string `json:"deviceId"`
	Name string `json:"name"`
	publicKeys
}

type relayState struct {
	AccountID     string   `json:"accountId"`
	DeviceID      string   `json:"deviceId"`
	RetentionDays int64    `json:"retentionDays"`
	Devices       []device `json:"devices"`
}

type relayItem struct {
	ID          string           `json:"id"`
	SenderID    string           `json:"senderId"`
	Targets     []string         `json:"targets"`
	Size        int64            `json:"size"`
	Meta        string           `json:"meta"`
	Signature   string           `json:"signature"`
	Envelope    string           `json:"envelope"`
	CommittedAt int64            `json:"committedAt"`
	ExpiresAt   int64            `json:"expiresAt"`
	ReceivedBy  map[string]int64 `json:"receivedBy"`
	NextChunk   int64            `json:"nextChunk"`
}

type itemInit struct {
	ID        string            `json:"id"`
	Targets   []string          `json:"targets"`
	Size      int64             `json:"size"`
	Meta      string            `json:"meta"`
	Signature string            `json:"signature"`
	Envelopes map[string]string `json:"envelopes"`
}

type listReply struct {
	Items      []relayItem `json:"items"`
	NextCursor string      `json:"nextCursor"`
}

type relayError int

func (e relayError) Error() string {
	switch int(e) {
	case 401, 403:
		return "The relay denied access to this file transfer."
	case 404:
		return "File transfer is unavailable on this relay or the item has expired."
	case 409:
		return "The relay could not continue this file transfer. Refresh and try again."
	case 429:
		return "The relay is busy. Try again shortly."
	case 507:
		return "The relay has run out of storage."
	default:
		return fmt.Sprintf("The relay returned HTTP %d for file transfer.", int(e))
	}
}

func relayDo(ctx context.Context, s relayaccount.Session, method, path, query, contentType string, data []byte) (*http.Response, error) {
	u, err := url.Parse(s.Server)
	if err != nil {
		return nil, errors.New("Invalid relay address.")
	}
	switch u.Scheme {
	case "ws":
		u.Scheme = "http"
	case "wss":
		u.Scheme = "https"
	default:
		return nil, errors.New("Invalid relay address.")
	}
	u.Path, u.RawPath, u.RawQuery = relayPath+path, "", query
	req, err := http.NewRequestWithContext(ctx, method, u.String(), bytes.NewReader(data))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+s.Token)
	if contentType != "" {
		req.Header.Set("Content-Type", contentType)
	}
	resp, err := relayHTTP.Do(req)
	if err != nil {
		return nil, errors.New("Could not reach the relay. Try again when connected.")
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		resp.Body.Close()
		return nil, relayError(resp.StatusCode)
	}
	return resp, nil
}

func relayJSON(ctx context.Context, s relayaccount.Session, method, path, query string, body, response any) error {
	var data []byte
	var err error
	contentType := ""
	if body != nil {
		data, err = json.Marshal(body)
		if err != nil {
			return err
		}
		contentType = "application/json"
	}
	resp, err := relayDo(ctx, s, method, path, query, contentType, data)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if response == nil {
		_, err := io.Copy(io.Discard, io.LimitReader(resp.Body, 64<<10))
		return err
	}
	if err := json.NewDecoder(io.LimitReader(resp.Body, 8<<20)).Decode(response); err != nil {
		return errors.New("The relay returned an invalid file transfer response.")
	}
	return nil
}

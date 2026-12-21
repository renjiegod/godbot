// Package push sends the phones' end-to-end encrypted notifications through
// Firebase Cloud Messaging (FCM HTTP v1). The relay never sees the content: it
// forwards the ciphertext a computer gives it as a data-only message.
package push

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"
)

// Scope is the OAuth scope FCM HTTP v1 needs.
const Scope = "https://www.googleapis.com/auth/firebase.messaging"

// DefaultEndpoint is FCM's API origin.
const DefaultEndpoint = "https://fcm.googleapis.com"

// Message is one data-only push for a phone.
type Message struct {
	Token       string
	HostID      string
	Ciphertext  string
	CollapseKey string
	TTLSeconds  int
}

// Sender delivers pushes.
type Sender interface {
	Send(ctx context.Context, m Message) error
}

// ErrTokenInvalid means FCM will never accept the token again, so the phone's
// registration should be removed.
var ErrTokenInvalid = errors.New("push: registration token is no longer valid")

// FCMOptions configures NewFCM.
type FCMOptions struct {
	// Credentials is a Google service account key (JSON) with project_id.
	Credentials []byte
	// Endpoint overrides DefaultEndpoint (tests point it at a fake).
	Endpoint string
	// TokenURL overrides the OAuth token URL of the credentials.
	TokenURL string
	// Concurrency caps simultaneous FCM requests (default 16).
	Concurrency int
	// Timeout bounds one FCM request (default 10s).
	Timeout time.Duration
	// HTTPClient is the base client for OAuth and FCM requests (optional).
	HTTPClient *http.Client
}

// FCM sends data messages with FCM HTTP v1.
type FCM struct {
	endpoint string
	project  string
	client   *http.Client
	sem      chan struct{}
}

// NewFCM reads the service account key and prepares an authorized client.
// No network request is made until the first push.
func NewFCM(opts FCMOptions) (*FCM, error) {
	cfg, err := google.JWTConfigFromJSON(opts.Credentials, Scope)
	if err != nil {
		return nil, fmt.Errorf("push: read FCM credentials: %w", err)
	}
	var sa struct {
		ProjectID string `json:"project_id"`
	}
	if err := json.Unmarshal(opts.Credentials, &sa); err != nil || sa.ProjectID == "" {
		return nil, errors.New("push: FCM credentials have no project_id")
	}
	if opts.TokenURL != "" {
		cfg.TokenURL = opts.TokenURL
	}
	if opts.Endpoint == "" {
		opts.Endpoint = DefaultEndpoint
	}
	if opts.Concurrency <= 0 {
		opts.Concurrency = 16
	}
	if opts.Timeout <= 0 {
		opts.Timeout = 10 * time.Second
	}
	ctx := context.Background()
	if opts.HTTPClient != nil {
		ctx = context.WithValue(ctx, oauth2.HTTPClient, opts.HTTPClient)
	}
	client := cfg.Client(ctx)
	client.Timeout = opts.Timeout
	return &FCM{
		endpoint: strings.TrimRight(opts.Endpoint, "/"),
		project:  sa.ProjectID,
		client:   client,
		sem:      make(chan struct{}, opts.Concurrency),
	}, nil
}

// Project is the Firebase project the credentials belong to.
func (f *FCM) Project() string { return f.project }

type androidConfig struct {
	Priority    string `json:"priority"`
	TTL         string `json:"ttl"`
	CollapseKey string `json:"collapse_key,omitempty"`
}

type fcmMessage struct {
	Token   string            `json:"token"`
	Android androidConfig     `json:"android"`
	Data    map[string]string `json:"data"`
}

// Send posts one data-only message. It returns ErrTokenInvalid when FCM says
// the token is gone, and another error for every other failure.
func (f *FCM) Send(ctx context.Context, m Message) error {
	select {
	case f.sem <- struct{}{}:
		defer func() { <-f.sem }()
	case <-ctx.Done():
		return ctx.Err()
	}
	body, err := json.Marshal(map[string]fcmMessage{"message": {
		Token:   m.Token,
		Android: androidConfig{Priority: "HIGH", TTL: strconv.Itoa(m.TTLSeconds) + "s", CollapseKey: m.CollapseKey},
		Data:    map[string]string{"v": "1", "h": m.HostID, "c": m.Ciphertext},
	}})
	if err != nil {
		return err
	}
	u := f.endpoint + "/v1/projects/" + url.PathEscape(f.project) + "/messages:send"
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, u, bytes.NewReader(body))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := f.client.Do(req)
	if err != nil {
		return fmt.Errorf("push: FCM request: %w", err)
	}
	defer resp.Body.Close()
	raw, _ := io.ReadAll(io.LimitReader(resp.Body, 64<<10))
	if resp.StatusCode == http.StatusOK {
		return nil
	}
	return classify(resp.StatusCode, raw)
}

type fcmError struct {
	Error struct {
		Code    int    `json:"code"`
		Message string `json:"message"`
		Status  string `json:"status"`
		Details []struct {
			Type            string `json:"@type"`
			ErrorCode       string `json:"errorCode"`
			FieldViolations []struct {
				Field string `json:"field"`
			} `json:"fieldViolations"`
		} `json:"details"`
	} `json:"error"`
}

func classify(status int, body []byte) error {
	var e fcmError
	_ = json.Unmarshal(body, &e)
	tokenField := false
	for _, d := range e.Error.Details {
		switch d.ErrorCode {
		case "UNREGISTERED", "SENDER_ID_MISMATCH":
			return ErrTokenInvalid
		}
		for _, v := range d.FieldViolations {
			if v.Field == "message.token" {
				tokenField = true
			}
		}
	}
	switch e.Error.Status {
	case "NOT_FOUND":
		return ErrTokenInvalid
	case "INVALID_ARGUMENT":
		if tokenField || strings.Contains(strings.ToLower(e.Error.Message), "registration token") {
			return ErrTokenInvalid
		}
	}
	if status == http.StatusNotFound && e.Error.Status == "" {
		return fmt.Errorf("push: FCM endpoint not found (HTTP 404)")
	}
	return fmt.Errorf("push: FCM answered HTTP %d %s", status, e.Error.Status)
}

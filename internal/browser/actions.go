package browser

import (
	"context"
	_ "embed"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
)

// Driver is scoped to the Bot's own browser (one task space for Ego). Only
// this package chooses CDP commands. No tool accepts CDP or script input.
type Driver interface {
	call(context.Context, string, fields, any) error
	Tabs(context.Context, string, *int) ([]Tab, error)
}

type Tab struct {
	ID         string `json:"targetId"`
	Title, URL string
	Current    bool
}

type Input struct {
	Ref, Text, Key string
	Submit         bool
	Values         []string
	Files          []File
}

type File struct {
	Name, Type string
	Bytes      []byte
}

// Document keeps handles in a Chromium isolated world. Replacing a node,
// navigating or returning from a user takeover invalidates old actions.
type Document struct {
	contextID   int
	loader, url string
	next        int
}

type Action struct {
	Kind, Label, Host, Fingerprint string
}

var errStaleTarget = errors.New("page or target changed, take a fresh browser_snapshot before acting")

//go:embed actions.js
var controls string

func (d *Document) Invalidate() {
	d.contextID = 0
	d.loader, d.url = "", ""
}

func (d *Document) run(ctx context.Context, driver Driver, op string, input Input, expected *Action) (Action, string, error) {
	var tree struct {
		FrameTree struct {
			Frame struct{ ID, URL, LoaderID, URLFragment string }
		}
	}
	if err := driver.call(ctx, "Page.getFrameTree", nil, &tree); err != nil {
		return Action{}, "", err
	}
	f := tree.FrameTree.Frame
	address := f.URL + f.URLFragment
	if address != "about:blank" {
		if _, err := webAddress(address); err != nil {
			return Action{}, "", err
		}
	}
	if op == "snapshot" {
		if d.contextID == 0 || d.loader != f.LoaderID || d.url != address {
			var world struct{ ExecutionContextID int }
			if err := driver.call(ctx, "Page.createIsolatedWorld", fields{"frameId": f.ID, "worldName": "godbot-browser-tools"}, &world); err != nil {
				return Action{}, "", err
			}
			d.contextID, d.loader, d.url = world.ExecutionContextID, f.LoaderID, address
		}
	}
	if d.contextID == 0 || d.loader != f.LoaderID || d.url != address {
		return Action{}, "", errStaleTarget
	}
	args, err := json.Marshal(fields{"op": op, "input": input, "expected": expected, "address": address, "start": d.next})
	if err != nil {
		return Action{}, "", err
	}
	var response struct {
		Result struct {
			Value *struct {
				Action      Action
				Text, Error string
				Next        int
			}
		}
	}
	params := fields{"expression": "(" + controls + ")(" + string(args) + ")", "contextId": d.contextID, "returnByValue": true, "silent": true, "userGesture": expected != nil}
	if err = driver.call(ctx, "Runtime.evaluate", params, &response); err != nil {
		d.Invalidate()
		return Action{}, "", err
	}
	value := response.Result.Value
	if value == nil {
		d.Invalidate()
		return Action{}, "", errStaleTarget
	}
	if value.Error != "" {
		return Action{}, "", errors.New(value.Error)
	}
	if op == "snapshot" {
		d.next = value.Next
	}
	return value.Action, value.Text, nil
}

func (d *Document) Snapshot(ctx context.Context, driver Driver) (string, error) {
	_, text, err := d.run(ctx, driver, "snapshot", Input{}, nil)
	return text, err
}

func (d *Document) Inspect(ctx context.Context, driver Driver, op string, input Input) (Action, error) {
	action, _, err := d.run(ctx, driver, op, input, nil)
	if err == nil && action.Fingerprint == "" {
		err = errStaleTarget
	}
	return action, err
}

func (d *Document) Apply(ctx context.Context, driver Driver, op string, input Input, checked Action) error {
	if checked.Fingerprint == "" {
		return errStaleTarget
	}
	_, _, err := d.run(ctx, driver, op, input, &checked)
	return err
}

func Back(ctx context.Context, driver Driver) error {
	var history struct {
		CurrentIndex int
		Entries      []struct {
			ID  int
			URL string
		}
	}
	if err := driver.call(ctx, "Page.getNavigationHistory", nil, &history); err != nil {
		return err
	}
	if history.CurrentIndex <= 0 || history.CurrentIndex >= len(history.Entries) {
		return nil
	}
	target := history.Entries[history.CurrentIndex-1]
	if target.URL != "about:blank" {
		if _, err := webAddress(target.URL); err != nil {
			return err
		}
	}
	return driver.call(ctx, "Page.navigateToHistoryEntry", fields{"entryId": target.ID}, nil)
}

func FormatTabs(tabs []Tab) string {
	var lines []string
	for i, tab := range tabs {
		marker := ""
		if tab.Current {
			marker = " (current)"
		}
		title := tab.Title
		if title == "" {
			title = "(untitled)"
		}
		lines = append(lines, fmt.Sprintf("[%d]%s %.300s — %.4000s", i, marker, title, tab.URL))
	}
	return strings.Join(lines, "\n")
}

func (d *Document) Ready() bool { return d.contextID != 0 }

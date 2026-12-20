package browser

import (
	"context"
	"errors"
	"slices"
)

// Tab IDs never come from a model. In particular a signed-in Ego user can
// have other tasks open that are not part of this Bot's browser.
func tabOperation(tabs []Tab, action string, index *int) (Tab, error) {
	if action != "select" && action != "close" {
		return Tab{}, errors.New("choose list, select or close")
	}
	if index == nil || *index < 0 || *index >= len(tabs) {
		return Tab{}, errors.New("no tab at that index, list the tabs first")
	}
	if action == "close" && len(tabs) == 1 {
		return Tab{}, errors.New("cannot close the last browser tab")
	}
	return tabs[*index], nil
}

func (c *Chromium) Tabs(ctx context.Context, action string, index *int) ([]Tab, error) {
	var targets struct {
		TargetInfos []struct {
			Tab
			Type string
		}
	}
	if err := c.command(ctx, "", "Target.getTargets", nil, &targets); err != nil {
		return nil, err
	}
	available := map[string]Tab{}
	for _, t := range targets.TargetInfos {
		if t.Type != "page" {
			continue
		}
		if _, err := webAddress(t.URL); t.URL != "about:blank" && err != nil {
			continue
		}
		t.Current = t.ID == c.targetID
		available[t.ID] = t.Tab
	}
	// Target.getTargets has no stable order. Keep the current page first on
	// initial discovery and append new targets without reindexing old tabs.
	if len(c.tabOrder) == 0 {
		c.tabOrder = []string{c.targetID}
	}
	c.tabOrder = slices.DeleteFunc(c.tabOrder, func(id string) bool { _, ok := available[id]; return !ok })
	for _, t := range targets.TargetInfos {
		if _, ok := available[t.ID]; ok && !slices.Contains(c.tabOrder, t.ID) {
			c.tabOrder = append(c.tabOrder, t.ID)
		}
	}
	var tabs []Tab
	for _, id := range c.tabOrder {
		tabs = append(tabs, available[id])
	}
	if action == "list" {
		return tabs, nil
	}
	tab, err := tabOperation(tabs, action, index)
	if err != nil {
		return nil, err
	}
	next := tab
	if action == "close" {
		if tab.Current {
			for _, other := range tabs {
				if !other.Current {
					next = other
					break
				}
			}
		}
		if err = c.command(ctx, "", "Target.closeTarget", fields{"targetId": tab.ID}, nil); err != nil {
			return nil, err
		}
		c.tabOrder = slices.Delete(c.tabOrder, *index, *index+1)
		if !tab.Current {
			return nil, nil
		}
	}
	if next.ID != c.targetID {
		previous := c.session
		if err = c.attachTab(ctx, next.ID); err != nil {
			return nil, err
		}
		if action != "close" {
			_ = c.command(ctx, "", "Target.detachFromTarget", fields{"sessionId": previous}, nil)
		}
	}
	return nil, c.call(ctx, "Page.bringToFront", nil, nil)
}

func (e *Ego) call(ctx context.Context, method string, params fields, target any) error {
	return e.run(ctx, "cdp", fields{"method": method, "params": params}, target)
}

func (e *Ego) Tabs(ctx context.Context, action string, index *int) ([]Tab, error) {
	var tabs []Tab
	if err := e.run(ctx, "tabs", nil, &tabs); err != nil {
		return nil, err
	}
	if action == "list" {
		return tabs, nil
	}
	tab, err := tabOperation(tabs, action, index)
	if err != nil {
		return nil, err
	}
	if err = e.run(ctx, "tab", fields{"label": tab.ID, "close": action == "close"}, nil); err != nil {
		return nil, err
	}
	if action == "select" {
		e.label = tab.ID
	} else if tab.Current {
		for _, other := range tabs {
			if !other.Current {
				e.label = other.ID
				break
			}
		}
	}
	return nil, nil
}

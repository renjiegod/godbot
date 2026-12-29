package workgc

import (
	"bufio"
	"bytes"
	"context"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"time"
)

// OccupiedSnapshot holds canonical active working directories from both Godbot sessions/jobs and OS processes.
type OccupiedSnapshot struct {
	dirs []string
}

// CaptureOccupied collects canonical in-use directories from explicit host paths and live OS processes.
func CaptureOccupied(ctx context.Context, hostPaths []string) OccupiedSnapshot {
	seen := map[string]bool{}
	var dirs []string
	add := func(raw string) {
		raw = strings.TrimSpace(raw)
		if raw == "" || !filepath.IsAbs(raw) {
			return
		}
		canon := filepath.Clean(raw)
		if resolved, err := ResolveCanonical(raw); err == nil {
			canon = resolved
		}
		if filepath.Dir(canon) == canon || seen[canon] {
			return
		}
		seen[canon] = true
		dirs = append(dirs, canon)
	}
	for _, p := range hostPaths {
		add(p)
	}
	for _, p := range osProcessCwds(ctx) {
		add(p)
	}
	return OccupiedSnapshot{dirs: dirs}
}

// Overlaps reports whether targetDir contains or is inside an active occupied directory
// that is at or below targetDir (an ancestor workspace root cwd does not block its child .godbot/work/GB-n).
func (o OccupiedSnapshot) Overlaps(targetDir string) (string, bool) {
	if targetDir == "" {
		return "", false
	}
	canonTarget := filepath.Clean(targetDir)
	if resolved, err := ResolveCanonical(targetDir); err == nil {
		canonTarget = resolved
	}
	for _, active := range o.dirs {
		// If a process's cwd is targetDir itself or any subdirectory inside targetDir, targetDir is in use.
		if PathWithin(active, canonTarget) {
			return active, true
		}
	}
	return "", false
}

func osProcessCwds(ctx context.Context) []string {
	selfPID := os.Getpid()
	switch runtime.GOOS {
	case "linux":
		entries, err := os.ReadDir("/proc")
		if err != nil {
			return nil
		}
		var out []string
		for _, entry := range entries {
			if !entry.IsDir() {
				continue
			}
			pid, err := strconv.Atoi(entry.Name())
			if err != nil || pid <= 0 || pid == selfPID {
				continue
			}
			if link, err := os.Readlink(filepath.Join("/proc", entry.Name(), "cwd")); err == nil && filepath.IsAbs(link) {
				out = append(out, link)
			}
		}
		return out
	case "darwin":
		lsof := "/usr/sbin/lsof"
		if _, err := os.Stat(lsof); err != nil {
			if found, lookErr := exec.LookPath("lsof"); lookErr == nil {
				lsof = found
			} else {
				return nil
			}
		}
		cctx, cancel := context.WithTimeout(ctx, 2*time.Second)
		defer cancel()
		args := []string{"-w", "-a", "-d", "cwd", "-Fn"}
		if uid := os.Getuid(); uid >= 0 {
			args = []string{"-w", "-a", "-u", strconv.Itoa(uid), "-d", "cwd", "-Fn"}
		}
		cmd := exec.CommandContext(cctx, lsof, args...)
		raw, err := cmd.Output()
		if err != nil && len(raw) == 0 {
			return nil
		}
		var out []string
		curPID := 0
		scanner := bufio.NewScanner(bytes.NewReader(raw))
		for scanner.Scan() {
			line := scanner.Text()
			if len(line) < 2 {
				continue
			}
			switch line[0] {
			case 'p':
				curPID, _ = strconv.Atoi(line[1:])
			case 'n':
				if curPID != selfPID && filepath.IsAbs(line[1:]) {
					out = append(out, line[1:])
				}
			}
		}
		return out
	default:
		return nil
	}
}

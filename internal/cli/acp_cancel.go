package cli

import (
	"context"
	"errors"
	"time"
)

// Allow a graceful cancel first and budget the close reply before the
// executor's five-second stop wait expires.
const (
	acpCancelGrace = 4 * time.Second
	acpCloseWait   = 750 * time.Millisecond
)

// A single local turn may span multiple Antigravity session/prompt requests.
// submit serializes writes and outcome folding. The protocol mutex protects
// wire, stopping, the cancellation timer and the close handshake.
type acpPendingPrompt struct {
	started     int64
	waitCtx     context.Context
	token       string
	wire        int
	stopping    bool
	outstanding int
	outcome     rawEvent
	cancelWait  context.CancelFunc
	timer       *time.Timer
	closeDone   chan struct{}
	retired     bool
}

// closingPrompt reports a session/close in flight. The protocol mutex is held.
func (s *acpSession) closingPrompt() <-chan struct{} {
	if call := s.pendingPrompt; call != nil {
		return call.closeDone
	}
	return nil
}

func (s *acpSession) finishPendingPrompt(call *acpPendingPrompt) bool {
	call.cancelWait()
	a := s.proto
	a.mu.Lock()
	if call.closeDone != nil {
		done := call.closeDone
		a.mu.Unlock()
		<-done
		a.mu.Lock()
	}
	if call.timer != nil {
		call.timer.Stop()
	}
	if s.pendingPrompt == call {
		s.pendingPrompt = nil
		s.isRunning = false
	}
	retired := call.retired
	a.mu.Unlock()
	return retired
}

func (s *acpSession) closeCancelledPrompt(p *peer, call *acpPendingPrompt, id string) {
	a := s.proto
	a.mu.Lock()
	if a.peer != p || s.pendingPrompt != call || s.released || s.isDead {
		a.mu.Unlock()
		return
	}
	call.closeDone = make(chan struct{})
	a.mu.Unlock()

	_, err := p.request(context.Background(), "session/close", map[string]any{"sessionId": id}, acpCloseWait)
	var rpcErr *RPCError
	a.mu.Lock()
	// Acknowledgement (including "resource not found") establishes that
	// work for this native session has stopped on this peer. Forget only
	// its prompt, and have the next turn reload the saved native ID.
	if a.peer == p && !s.isDead && (err == nil || errors.As(err, &rpcErr) && rpcErr.Code == -32002) {
		s.isDead = true
		call.retired = true
		call.cancelWait()
	}
	close(call.closeDone)
	call.closeDone = nil
	a.mu.Unlock()
}

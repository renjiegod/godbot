package cli

import (
	"errors"
	"regexp"
)

// A failed resume is not proof of a deleted conversation. Authentication,
// rate limits, ownership/cwd conflicts and a lost reply keep the binding.
var missingConversation = regexp.MustCompile(`^(?i)(?:invalid (?:request|params):\s*)?(?:unknown (?:thread|session)(?:$|[:.]| id(?:$|[: ]))|(?:thread|session)(?: [A-Za-z0-9_-]+)? (?:not found|missing|no longer exists|was deleted)\b|no (?:conversation|rollout) found (?:with|for) (?:session|thread)\b)`)
var unsupportedMCP = regexp.MustCompile(`(?i)\bmcp(?:servers?|config|transport|capabilities)?\b|\b(?:streamable http|stdio) (?:not supported|unsupported)\b`)

func nativeSessionGone(err error) bool {
	var rpc *RPCError
	return !DeliveryUnknown(err) && errors.As(err, &rpc) && missingConversation.MatchString(rpc.Message)
}
func retryMCPTransport(err error) bool {
	var rpc *RPCError
	return !DeliveryUnknown(err) && errors.As(err, &rpc) && !acpAuthError.MatchString(rpc.Message) && !acpTimeoutError.MatchString(rpc.Message) && unsupportedMCP.MatchString(rpc.Message)
}

package turns

import "testing"

func TestReviewOriginRequiresMatchingHostDelivery(t *testing.T) {
	const assignment = "board-review/assignment"
	gov := governance{}
	source := Source{Kind: KindBot, Role: "continue", ExchangeID: assignment, Work: assignment,
		GodbotInitiator: ReviewOrigin(assignment)}
	if got := gov.messageSource(source, nil); !got.IsReview() {
		t.Fatalf("host assignment origin: %+v", got)
	}
	source.Role, source.ExchangeID, source.Resumed, source.ResumeOf = "resume", "new-exchange", true, "session:2"
	if got := gov.messageSource(source, nil); !got.IsReview() {
		t.Fatalf("resumed assignment origin: %+v", got)
	}
	source.Work = "board-review/different-assignment"
	if got := gov.messageSource(source, nil); got.IsReview() || !got.ReadOnly {
		t.Fatalf("mismatched assignment origin: %+v", got)
	}
	source.Work, source.SenderSessionID = assignment, "bot"
	if got := gov.messageSource(source, nil); got.IsReview() || !got.ReadOnly {
		t.Fatalf("Bot relay origin: %+v", got)
	}
}

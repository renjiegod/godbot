package host

import (
	"testing"

	"github.com/renjiegod/godbot/internal/team"
)

func TestNativeACPQuestionOwnerAndRecovery(t *testing.T) {
	r, _ := openConnectorRuntime(t)
	ctx := t.Context()
	waiter := &nativeQuestionWaiter{id: "question", choices: map[string]string{"Pick me": "0"}, reply: make(chan []string, 1)}
	if err := r.change(ctx, func(st *teamState) error {
		questions := st.objectField("questions")
		questions["part"] = object{"id": waiter.id, "nativeACP": true}
		questions["old-part"] = object{"id": "expired", "nativeACP": true}
		questions["other-part"] = object{"id": "existing ask_user card"}
		st.touch("questions")
		r.nativeQuestions = map[string]*nativeQuestionWaiter{"part": waiter}
		return nil
	}); err != nil {
		t.Fatal(err)
	}
	answer := object{"sessionId": "part", "questionId": waiter.id, "answer": object{"selected": []any{"Pick me"}}}
	if reply, _ := r.Write(ctx, team.RemotePeer, "answer-question", answer); reply.OK {
		t.Fatal("a non-owner answered the waiting Agent")
	}
	if reply, _ := r.Write(ctx, team.PhoneOwner, "answer-question", answer); !reply.OK {
		t.Fatalf("the paired phone owner could not answer: %+v", reply.Error)
	}
	select {
	case id := <-waiter.reply:
		if len(id) != 1 || id[0] != "0" {
			t.Fatalf("selected choice ID %q", id)
		}
	default:
		t.Fatal("the answer did not settle the waiting request")
	}
	if err := r.recoverNativeQuestions(ctx); err != nil {
		t.Fatal(err)
	}
	r.read(func(st *teamState) {
		questions := obj(st.fields["questions"])
		if len(questions) != 1 || str(obj(questions["other-part"])["id"]) != "existing ask_user card" {
			t.Errorf("questions after recovery: %v", questions)
		}
	})
}

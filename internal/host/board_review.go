package host

import "slices"

func currentReviewer(work object) string {
	review := obj(work["botReview"])
	if slices.Contains([]string{"queued", "assigned"}, str(review["state"])) &&
		sameNumber(review["evidenceRevision"], work["evidenceRevision"]) {
		return str(review["botId"])
	}
	return ""
}

// reviewAssignment allows a Bot to inspect and decide only the evidence that
// the host assigned to this turn. Ownership of the work stays with its author.
func (l *lifecycle) reviewAssignment(t *btx, env *boardEnv, sessionID, id string) (*cardRow, object) {
	live, running := env.live[sessionID]
	if !running {
		return nil, nil
	}
	var row *cardRow
	if id != "" {
		row = t.cardByID(id)
	} else {
		assignment := t.row(`SELECT number FROM board_cards WHERE kind='work'
			AND json_extract(meta, '$.work.state')='review'
			AND json_extract(meta, '$.work.botReview.state')='assigned'
			AND json_extract(meta, '$.work.botReview.sessionId')=?`, sessionID)
		if assignment != nil {
			row = t.card(num(assignment["number"]))
		}
	}
	meta := l.state(row)
	if meta == nil || !env.cardAllowed(row) {
		return nil, nil
	}
	work := workOfMeta(meta)
	review := obj(work["botReview"])
	bot := env.ownerOf(sessionID)
	if bot != currentReviewer(work) || str(review["state"]) != "assigned" || str(work["state"]) != "review" ||
		str(work["ownerReviewReason"]) != "" || str(review["sessionId"]) != sessionID ||
		str(review["id"]) == "" || !slices.Contains(live.works, str(review["id"])) ||
		env.roomOf(sessionID) != str(meta["room"]) || !botReviewerEligible(env, meta, bot) {
		return nil, nil
	}
	return row, meta
}

func reviewContext(row *cardRow, meta object) object {
	work := workOfMeta(meta)
	return object{
		"workItemId": cardID(row.number), "state": work["state"], "owner": meta["owner"],
		"title": meta["title"], "criteria": meta["criteria"], "description": meta["description"],
		"evidence": work["evidence"], "evidenceRefs": nonNilList(work["evidenceRefs"]),
		"requirementsRevision": work["requirements"], "evidenceRevision": work["evidenceRevision"],
	}
}

func (l *lifecycle) reviewChildrenReady(t *btx, number int64, botReview bool) bool {
	for _, child := range l.childrenOf(t, number) {
		meta := child.meta()
		state := str(workOfMeta(meta)["state"])
		if requiredChild(meta) && (!settledState(state) || (botReview && state != "done")) {
			return false
		}
	}
	return true
}

func (l *lifecycle) approveReview(t *btx, env *boardEnv, row *cardRow, meta object, actor, reason string) {
	work := workOfMeta(meta)
	if len(l.b.pendingPrerequisites(t, env, row, meta)) != 0 || len(obj(work["waits"])) != 0 ||
		!l.reviewChildrenReady(t, row.number, actor != "user") {
		throw(errStale)
	}
	delete(work, "botReview")
	work["review"] = reason
	if !l.move(t, env, row.number, meta, "approve", object{"actor": actor, "text": nilIfEmpty(reason)}) {
		throw(errStale)
	}
	l.refreshParent(t, env, meta)
}

func (l *lifecycle) reviewForAgent(t *btx, env *boardEnv, row *cardRow, meta object, bot string, args object) object {
	work := workOfMeta(meta)
	revision := work["evidenceRevision"]
	if !sameNumber(args["evidence_revision"], revision) ||
		num(obj(work["proof"])["requirements"]) != num(work["requirements"]) ||
		l.liveExecution(t, env, row.number) || l.bound(row.number) {
		throw(errStale)
	}
	reason := l.safe(args["reason"], 8000)
	if reason == "" {
		throwRefused("Describe what you verified or what needs attention.")
	}
	action := str(args["action"])
	switch action {
	case "approve":
		l.approveReview(t, env, row, meta, bot, reason)
	case "request_changes":
		if num(work["botReviewReworks"]) < 2 {
			l.queue(t, env, row, meta, reason, bot)
			break
		}
		action = "escalate"
		reason = "The work still needs changes after two Bot review rounds. " + reason
		fallthrough
	case "escalate":
		review := obj(work["botReview"])
		review["state"], review["reason"] = "owner", reason
		work["review"] = reason
		l.write(t, env, row.number, meta, "review", object{"actor": bot, "text": reason})
	default:
		throwRefused("Choose approve, request_changes, or escalate.")
	}
	return object{"workItemId": cardID(row.number), "evidenceRevision": revision, "action": action, "state": work["state"]}
}

package team

// RoomMode reads older opt-in routing without rewriting the stored team.
func RoomMode(room map[string]any) string {
	mode := str(room["mode"])
	if mode == "admin" && yes(room["godbotAutoRoute"]) {
		return "smart"
	}
	return mode
}

func ValidRoomMode(mode string) bool {
	switch mode {
	case "smart", "admin", "everyone", "mentions":
		return true
	}
	return false
}

// RoomMentions uses the same literal, device suffix and longest-name rules as delivery.
func RoomMentions(text string, members []RoundMember) (bool, []RoundMember) {
	return mentions(text, members)
}

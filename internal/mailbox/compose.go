package mailbox

import (
	"bytes"
	"encoding/base64"
	"errors"
	"fmt"
	"io"
	"mime"
	"mime/multipart"
	"mime/quotedprintable"
	"net/textproto"
	"strings"
	"unicode"

	"github.com/google/uuid"
)

type File struct {
	Name string
	Data []byte
}

type Extras struct {
	Files    []File
	ParentID string
}

// PrepareWithExtras constructs the entire message from already-checked bytes.
// Gmail takes its envelope from the RFC 5322 headers; SMTP must omit Bcc.
func PrepareWithExtras(from string, draft Draft, attempt uuid.UUID, extras Extras, gmail bool) (ApprovedMessage, error) {
	if attempt == uuid.Nil || !smtpAddress(from) {
		return ApprovedMessage{}, ErrInvalidDraft
	}
	raw, recipients, err := buildMessage(from, draft, DeliveryMessageID(attempt), extras, gmail)
	if err != nil {
		return ApprovedMessage{}, err
	}
	return ApprovedMessage{from: from, recipients: recipients, raw: raw}, nil
}

func writeTextPart(dst io.Writer, text string) error {
	writer := quotedprintable.NewWriter(dst)
	_, err := io.WriteString(writer, text)
	return errors.Join(err, writer.Close())
}

func writeBody(out *bytes.Buffer, body string, extras Extras) error {
	if extras.ParentID != "" {
		if !ValidMessageID(extras.ParentID) {
			return ErrInvalidDraft
		}
		fmt.Fprintf(out, "In-Reply-To: <%s>\r\nReferences: <%s>\r\n", extras.ParentID, extras.ParentID)
	}
	out.WriteString("MIME-Version: 1.0\r\n")
	if len(extras.Files) == 0 {
		out.WriteString("Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n")
		return writeTextPart(out, body)
	}
	if len(extras.Files) > MaxFiles {
		return ErrLimit
	}
	multi := multipart.NewWriter(out)
	fmt.Fprintf(out, "Content-Type: multipart/mixed; boundary=\"%s\"\r\n\r\n", multi.Boundary())
	text, err := multi.CreatePart(textproto.MIMEHeader{"Content-Type": {"text/plain; charset=UTF-8"}, "Content-Transfer-Encoding": {"quoted-printable"}})
	if err != nil {
		return err
	}
	if err := writeTextPart(text, body); err != nil {
		return err
	}
	total := 0
	for _, file := range extras.Files {
		total += len(file.Data)
		if total > MaxAttachmentBytes {
			return ErrLimit
		}
		if file.Name == "" || len(file.Name) > 255 || strings.ContainsAny(file.Name, "/\\") || strings.ContainsFunc(file.Name, unicode.IsControl) {
			return ErrInvalidDraft
		}
		disposition := mime.FormatMediaType("attachment", map[string]string{"filename": file.Name})
		if disposition == "" {
			return ErrInvalidDraft
		}
		part, err := multi.CreatePart(textproto.MIMEHeader{"Content-Type": {"application/octet-stream"}, "Content-Transfer-Encoding": {"base64"}, "Content-Disposition": {disposition}})
		if err != nil {
			return err
		}
		data := file.Data
		for len(data) > 0 {
			n := min(len(data), 57)
			if _, err := fmt.Fprintf(part, "%s\r\n", base64.StdEncoding.EncodeToString(data[:n])); err != nil {
				return err
			}
			data = data[n:]
		}
	}
	return multi.Close()
}

func (m ApprovedMessage) GmailRaw() string {
	return base64.RawURLEncoding.EncodeToString(m.raw)
}

func GmailDraft(from string, draft Draft) (string, error) {
	data, err := draftMessage(from, draft)
	if err != nil {
		return "", err
	}
	return base64.RawURLEncoding.EncodeToString(data), nil
}

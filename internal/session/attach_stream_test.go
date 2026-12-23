package session

import (
	"bytes"
	"context"
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestSaveFileStream(t *testing.T) {
	home := testHome(t)
	files := NewAttachments(home)
	data := bytes.Repeat([]byte("report\x00\xfe"), 10_000)
	ref, err := files.SaveFileStream(t.Context(), bytes.NewBuffer(data), `../re:port.csv`, int64(len(data)))
	if err != nil {
		t.Fatal(err)
	}
	saved, err := NewAttachments(home).ReadFile(ref)
	if err != nil || ref.Name != "re_port.csv" || !bytes.Equal(saved, data) {
		t.Fatalf("read back: %v, %d bytes, %v", ref, len(saved), err)
	}
	retry, err := files.SaveFile(t.Context(), data, ref.Name)
	if err != nil || retry != ref {
		t.Fatalf("normal attachment store did not reuse stream: %v, %v", retry, err)
	}
}

func TestSaveFileStreamRejectsIncompleteInput(t *testing.T) {
	home := testHome(t)
	files := NewAttachments(home)
	for _, size := range []int64{1, 3} {
		if _, err := files.SaveFileStream(t.Context(), bytes.NewBufferString("ab"), "data", size); !errors.Is(err, ErrAttachment) {
			t.Fatalf("size %d: %v", size, err)
		}
	}
	ctx, cancel := context.WithCancel(t.Context())
	reader := streamReaderFunc(func(buf []byte) (int, error) {
		cancel()
		return copy(buf, "a"), nil
	})
	if _, err := files.SaveFileStream(ctx, reader, "data", 2); !errors.Is(err, context.Canceled) {
		t.Fatalf("cancelled stream: %v", err)
	}
	entries, err := os.ReadDir(filepath.Join(files.dir, ".staging"))
	if err != nil || len(entries) != 0 {
		t.Fatalf("incomplete staged files: %v, %v", entries, err)
	}
	var rows int
	if err := home.Main.QueryRow("SELECT count(*) FROM files").Scan(&rows); err != nil || rows != 0 {
		t.Fatalf("recorded incomplete files: %d, %v", rows, err)
	}
}

type streamReaderFunc func([]byte) (int, error)

func (f streamReaderFunc) Read(p []byte) (int, error) { return f(p) }

func TestStageFileStreamPublishAndCleanup(t *testing.T) {
	home := testHome(t)
	files := NewAttachments(home)
	data := bytes.Repeat([]byte("chunk-0123456789"), 150_000) // ~2.4 MB
	staged, err := files.StageFileStream(t.Context(), bytes.NewReader(data), `nested/large:report.bin`, 10<<20)
	if err != nil {
		t.Fatal(err)
	}
	if staged.Name != "large_report.bin" || staged.Size != int64(len(data)) {
		t.Fatalf("unexpected staged metadata: %+v", staged)
	}
	ref, err := files.PublishStagedFile(t.Context(), staged)
	if err != nil {
		t.Fatal(err)
	}
	RemoveStagedFile(staged.Path)
	if _, err := os.Stat(staged.Path); !os.IsNotExist(err) {
		t.Fatalf("staged temp file remained: %v", err)
	}
	saved, err := NewAttachments(home).ReadFile(ref)
	if err != nil || ref.Name != "large_report.bin" || !bytes.Equal(saved, data) {
		t.Fatalf("published staged file mismatch: %+v, %d bytes, %v", ref, len(saved), err)
	}

	// CleanStagedFiles sweeps staged-* and upload-* leftovers without touching attachment-*.
	upload, err := files.NewUploadTemp()
	if err != nil {
		t.Fatal(err)
	}
	uploadPath := upload.Name()
	_ = upload.Close()
	keepPath := filepath.Join(files.dir, ".staging", "attachment-keep")
	if err := os.WriteFile(keepPath, []byte("keep"), 0o600); err != nil {
		t.Fatal(err)
	}
	files.CleanStagedFiles()
	if _, err := os.Stat(uploadPath); !os.IsNotExist(err) {
		t.Fatalf("upload temp survived cleanup: %v", err)
	}
	if _, err := os.Stat(keepPath); err != nil {
		t.Fatalf("unrelated staging file was removed: %v", err)
	}
}

func TestStageFileStreamEnforcesMaxBytes(t *testing.T) {
	home := testHome(t)
	files := NewAttachments(home)
	if _, err := files.StageFileStream(t.Context(), bytes.NewReader([]byte("abcdef")), "big.txt", 5); !errors.Is(err, ErrAttachment) || !errors.Is(err, ErrAttachmentTooLarge) {
		t.Fatalf("oversize stream returned %v", err)
	}
	entries, err := os.ReadDir(filepath.Join(files.dir, ".staging"))
	if err != nil || len(entries) != 0 {
		t.Fatalf("oversize stream left temp files: %v, %v", entries, err)
	}
}

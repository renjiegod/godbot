package account

import (
	"bytes"
	"context"
	"database/sql"
	"errors"
	"io"
	"os"
	"path/filepath"
	"time"
)

func openTransferBlobs(dataPath string) (*os.Root, string, error) {
	if dataPath == "" {
		dir, err := os.MkdirTemp("", "godbot-relay-transfers-")
		if err != nil {
			return nil, "", err
		}
		root, err := os.OpenRoot(dir)
		if err != nil {
			_ = os.Remove(dir)
			return nil, "", err
		}
		return root, dir, nil
	}
	dir, err := filepath.Abs(dataPath + ".transfers")
	if err != nil {
		return nil, "", err
	}
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return nil, "", err
	}
	root, err := os.OpenRoot(dir)
	return root, "", err
}

func transferChunkLength(size, index int64) (int, error) {
	if index < 0 || index >= chunkCount(size) {
		return 0, ErrInvalid
	}
	remaining := size - index*TransferChunkSize
	return int(min(remaining, TransferChunkSize)) + TransferTagSize, nil
}

func transferChunkOffset(index int64) int64 {
	return index * (TransferChunkSize + TransferTagSize)
}

func (s *Store) ReadTransferChunk(ctx context.Context, token, id string, index int64, now time.Time) ([]byte, error) {
	return withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) ([]byte, error) {
		item, err := loadTransfer(ctx, tx, owner, id, now)
		if err != nil {
			return nil, err
		}
		if item.CommittedAt == 0 {
			return nil, ErrTransferNotFound
		}
		length, err := transferChunkLength(item.Size, index)
		if err != nil {
			return nil, err
		}
		return s.readTransferChunk(id, index, length)
	})
}

func (s *Store) readTransferChunk(id string, index int64, length int) ([]byte, error) {
	file, err := s.transferBlobs.Open(id)
	if err != nil {
		return nil, err
	}
	defer file.Close()
	data := make([]byte, length)
	if _, err := file.ReadAt(data, transferChunkOffset(index)); err != nil {
		return nil, err
	}
	return data, nil
}

// TransferUploadLength authorizes an upload before the HTTP handler reads the
// request body. WriteTransferChunk rechecks the sender after that read.
func (s *Store) TransferUploadLength(ctx context.Context, token, id string, index int64, now time.Time) (int, error) {
	return withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) (int, error) {
		item, err := loadTransfer(ctx, tx, owner, id, now)
		if err != nil {
			return 0, err
		}
		if item.SenderID != owner.DeviceID {
			return 0, ErrTransferNotFound
		}
		if index > item.NextChunk {
			return 0, ErrTransferConflict
		}
		return transferChunkLength(item.Size, index)
	})
}

func (s *Store) WriteTransferChunk(ctx context.Context, token, id string, index int64, data []byte, now time.Time) error {
	_, err := withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) (struct{}, error) {
		item, err := loadTransfer(ctx, tx, owner, id, now)
		if err != nil {
			return struct{}{}, err
		}
		if item.SenderID != owner.DeviceID {
			return struct{}{}, ErrTransferNotFound
		}
		length, err := transferChunkLength(item.Size, index)
		if err != nil || length != len(data) {
			return struct{}{}, ErrInvalid
		}
		if index < item.NextChunk {
			saved, err := s.readTransferChunk(id, index, length)
			if err == nil && !bytes.Equal(saved, data) {
				err = ErrTransferConflict
			}
			return struct{}{}, err
		}
		if index != item.NextChunk || item.CommittedAt > 0 {
			return struct{}{}, ErrTransferConflict
		}
		if err := s.writeTransferChunk(id, index, data); err != nil {
			return struct{}{}, err
		}
		_, err = tx.ExecContext(ctx, `UPDATE relay_transfers SET next_chunk = next_chunk + 1 WHERE id = ?`, id)
		return struct{}{}, err
	})
	return err
}

func (s *Store) writeTransferChunk(id string, index int64, data []byte) error {
	file, err := s.transferBlobs.OpenFile(id, os.O_WRONLY|os.O_CREATE, 0o600)
	if err != nil {
		return err
	}
	defer file.Close()
	if written, err := file.WriteAt(data, transferChunkOffset(index)); err != nil {
		return err
	} else if written != len(data) {
		return io.ErrShortWrite
	}
	// Make the bytes durable before advancing the database cursor. After an
	// interruption an unacknowledged slot can be safely rewritten in place.
	if err := file.Sync(); err != nil {
		return err
	}
	if index != 0 {
		return nil
	}
	dir, err := s.transferBlobs.Open(".")
	if err != nil {
		return err
	}
	defer dir.Close()
	return dir.Sync()
}

func (s *Store) PruneTransfers(ctx context.Context, now time.Time) error {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	rows, err := tx.QueryContext(ctx, `SELECT t.id FROM relay_transfers t
		WHERE t.canceled = 1 OR (t.expires_at > 0 AND t.expires_at <= ?) OR
		(t.committed_at = 0 AND NOT EXISTS (SELECT 1 FROM relay_account_devices d WHERE d.device_id = t.sender_id))
		ORDER BY t.expires_at LIMIT 100`, now.UnixMilli())
	if err != nil {
		return err
	}
	var ids []string
	for rows.Next() {
		var id string
		if err := rows.Scan(&id); err != nil {
			_ = rows.Close()
			return err
		}
		ids = append(ids, id)
	}
	if err := rows.Err(); err != nil {
		_ = rows.Close()
		return err
	}
	if err := rows.Close(); err != nil {
		return err
	}
	var firstError error
	for _, id := range ids {
		if err := s.transferBlobs.Remove(id); err != nil && !errors.Is(err, os.ErrNotExist) {
			firstError = errors.Join(firstError, err)
			continue
		}
		if _, err := tx.ExecContext(ctx, `DELETE FROM relay_transfers WHERE id = ?`, id); err != nil {
			return errors.Join(firstError, err)
		}
	}
	if len(ids) > 0 {
		// A crash between unlink and commit merely leaves a database row that
		// is no longer accessible and will be swept again.
		dir, err := s.transferBlobs.Open(".")
		if err != nil {
			return errors.Join(firstError, err)
		}
		err = errors.Join(dir.Sync(), dir.Close())
		if err != nil {
			return errors.Join(firstError, err)
		}
	}
	return errors.Join(firstError, tx.Commit())
}

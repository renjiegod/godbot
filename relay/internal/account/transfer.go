package account

import (
	"context"
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"errors"
	"math"
	"slices"
	"strconv"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/renjiegod/godbot/relay/internal/identity"
)

const (
	// TransferChunkSize is the number of plaintext bytes in a full chunk.
	TransferChunkSize    = 1 << 20
	TransferTagSize      = 16
	transferPageSize     = 50
	defaultRetentionDays = 7
	dayMS                = int64(24 * time.Hour / time.Millisecond)
	// A timestamp at the limit must still be representable in clients' Date.
	maxDateMS = 8_640_000_000_000_000
)

var (
	ErrTransferConflict          = errors.New("conflicting transfer operation")
	ErrTransferNotFound          = errors.New("transfer not found")
	ErrTransferDeviceRequired    = errors.New("transfer device keys required")
	ErrTransferIncomplete        = errors.New("transfer has missing chunks")
	ErrTransferTargetUnavailable = errors.New("transfer target no longer available")
)

const transferSchema = `
CREATE TABLE IF NOT EXISTS relay_transfer_devices (
  device_id TEXT PRIMARY KEY REFERENCES relay_account_devices(device_id) ON DELETE CASCADE,
  encryption_key TEXT NOT NULL,
  signing_key TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS relay_transfer_settings (
  account_id TEXT PRIMARY KEY REFERENCES relay_accounts(account_id) ON DELETE CASCADE,
  retention_days INTEGER NOT NULL CHECK (retention_days > 0)
);
CREATE TABLE IF NOT EXISTS relay_transfers (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES relay_accounts(account_id) ON DELETE CASCADE,
  sender_id TEXT NOT NULL,
  targets TEXT NOT NULL,
  size INTEGER NOT NULL CHECK (size >= 0),
  meta TEXT NOT NULL,
  signature TEXT NOT NULL,
  next_chunk INTEGER NOT NULL DEFAULT 0,
  committed_at INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL DEFAULT 0,
  canceled INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS relay_transfer_timeline ON relay_transfers(account_id, committed_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS relay_transfer_expiry ON relay_transfers(expires_at) WHERE expires_at > 0;
CREATE TABLE IF NOT EXISTS relay_transfer_grants (
  transfer_id TEXT NOT NULL REFERENCES relay_transfers(id) ON DELETE CASCADE,
  device_id TEXT NOT NULL,
  envelope TEXT NOT NULL,
  received_at INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (transfer_id, device_id)
);
CREATE INDEX IF NOT EXISTS relay_transfer_inbox ON relay_transfer_grants(device_id, transfer_id);
`

type TransferDeviceKeys struct {
	EncryptionKey string `json:"encryptionKey"`
	SigningKey    string `json:"signingKey"`
}

type TransferDevice struct {
	DeviceID string `json:"deviceId"`
	Name     string `json:"name"`
	TransferDeviceKeys
}

type TransferState struct {
	AccountID     string           `json:"accountId"`
	DeviceID      string           `json:"deviceId"`
	RetentionDays int64            `json:"retentionDays"`
	Devices       []TransferDevice `json:"devices"`
}

type TransferInit struct {
	ID        string            `json:"id"`
	Targets   []string          `json:"targets"`
	Size      int64             `json:"size"`
	Meta      string            `json:"meta"`
	Signature string            `json:"signature"`
	Envelopes map[string]string `json:"envelopes"`
}

type TransferItem struct {
	ID          string           `json:"id"`
	SenderID    string           `json:"senderId"`
	Targets     []string         `json:"targets"`
	Size        int64            `json:"size"`
	Meta        string           `json:"meta"`
	Signature   string           `json:"signature"`
	Envelope    string           `json:"envelope"`
	CommittedAt int64            `json:"committedAt"`
	ExpiresAt   int64            `json:"expiresAt"`
	ReceivedBy  map[string]int64 `json:"receivedBy"`
	NextChunk   int64            `json:"nextChunk"`
}

type TransferPage struct {
	Items      []TransferItem `json:"items"`
	NextCursor string         `json:"nextCursor"`
}

func withTransferDevice[T any](ctx context.Context, s *Store, token string, registered bool, op func(*sql.Tx, Session) (T, error)) (T, error) {
	var zero T
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return zero, err
	}
	defer tx.Rollback()
	owner, err := session(ctx, tx, token)
	if err != nil {
		return zero, err
	}
	if err := requireEnrollment(ctx, tx, owner.DeviceID); err != nil {
		return zero, err
	}
	if registered {
		if err := requireTransferDevice(ctx, tx, owner.AccountID, owner.DeviceID); err != nil {
			return zero, err
		}
	}
	result, err := op(tx, owner)
	if err != nil {
		return zero, err
	}
	if err := tx.Commit(); err != nil {
		return zero, err
	}
	return result, nil
}

func requireTransferDevice(ctx context.Context, q queryer, accountID, deviceID string) error {
	var active bool
	err := q.QueryRowContext(ctx, `SELECT EXISTS (
		SELECT 1 FROM relay_transfer_devices t JOIN relay_account_devices d USING (device_id)
		WHERE t.device_id = ? AND d.account_id = ?
		AND EXISTS (SELECT 1 FROM relay_account_links l WHERE l.device_id = d.device_id)
	)`, deviceID, accountID).Scan(&active)
	if err == nil && !active {
		return ErrTransferDeviceRequired
	}
	return err
}

func retentionDays(ctx context.Context, tx *sql.Tx, accountID string) (int64, error) {
	days := int64(defaultRetentionDays)
	err := tx.QueryRowContext(ctx, `SELECT retention_days FROM relay_transfer_settings WHERE account_id = ?`, accountID).Scan(&days)
	if errors.Is(err, sql.ErrNoRows) {
		return defaultRetentionDays, nil
	}
	return days, err
}

func (s *Store) TransferState(ctx context.Context, token string) (TransferState, error) {
	return withTransferDevice(ctx, s, token, false, func(tx *sql.Tx, owner Session) (TransferState, error) {
		days, err := retentionDays(ctx, tx, owner.AccountID)
		if err != nil {
			return TransferState{}, err
		}
		rows, err := tx.QueryContext(ctx, `SELECT d.device_id, d.name, t.encryption_key, t.signing_key
			FROM relay_transfer_devices t JOIN relay_account_devices d USING (device_id)
			WHERE d.account_id = ? AND EXISTS (SELECT 1 FROM relay_account_links l WHERE l.device_id = d.device_id)
			ORDER BY d.name COLLATE NOCASE, d.device_id`, owner.AccountID)
		if err != nil {
			return TransferState{}, err
		}
		defer rows.Close()
		state := TransferState{AccountID: owner.AccountID, DeviceID: owner.DeviceID, RetentionDays: days, Devices: []TransferDevice{}}
		for rows.Next() {
			var device TransferDevice
			if err := rows.Scan(&device.DeviceID, &device.Name, &device.EncryptionKey, &device.SigningKey); err != nil {
				return TransferState{}, err
			}
			state.Devices = append(state.Devices, device)
		}
		return state, rows.Err()
	})
}

func (s *Store) RegisterTransferDevice(ctx context.Context, token string, keys TransferDeviceKeys) error {
	if _, valid := fixedBytes(keys.EncryptionKey, 32); !valid {
		return ErrInvalid
	}
	if _, valid := fixedBytes(keys.SigningKey, 32); !valid {
		return ErrInvalid
	}
	_, err := withTransferDevice(ctx, s, token, false, func(tx *sql.Tx, owner Session) (struct{}, error) {
		_, err := tx.ExecContext(ctx, `INSERT INTO relay_transfer_devices(device_id,encryption_key,signing_key)
			VALUES(?,?,?) ON CONFLICT(device_id) DO NOTHING`, owner.DeviceID, keys.EncryptionKey, keys.SigningKey)
		if err != nil {
			return struct{}{}, err
		}
		var saved TransferDeviceKeys
		err = tx.QueryRowContext(ctx, `SELECT encryption_key,signing_key FROM relay_transfer_devices WHERE device_id = ?`, owner.DeviceID).
			Scan(&saved.EncryptionKey, &saved.SigningKey)
		if err == nil && saved != keys {
			return struct{}{}, ErrTransferConflict
		}
		return struct{}{}, err
	})
	return err
}

func (s *Store) SetTransferRetention(ctx context.Context, token string, days int64, now time.Time) error {
	if !validRetentionDays(days, now.UnixMilli()) {
		return ErrInvalid
	}
	_, err := withTransferDevice(ctx, s, token, false, func(tx *sql.Tx, owner Session) (struct{}, error) {
		_, err := tx.ExecContext(ctx, `INSERT INTO relay_transfer_settings(account_id,retention_days) VALUES(?,?)
			ON CONFLICT(account_id) DO UPDATE SET retention_days = excluded.retention_days`, owner.AccountID, days)
		return struct{}{}, err
	})
	return err
}

func validRetentionDays(days, startMS int64) bool {
	return days > 0 && startMS >= 0 && days <= (maxDateMS-startMS)/dayMS
}

func validTransferID(id string) bool {
	parsed, err := uuid.Parse(id)
	return err == nil && parsed.Version() == 4 && parsed.String() == id
}

func validTransferCiphertext(value string) bool {
	if len(value) > 32768 || len(value) < base64.RawURLEncoding.EncodedLen(TransferTagSize) || !identity.IsBase64URL(value) {
		return false
	}
	data, err := base64.RawURLEncoding.Strict().DecodeString(value)
	return err == nil && len(data) >= TransferTagSize
}

func chunkCount(size int64) int64 {
	if size == 0 {
		return 0
	}
	return 1 + (size-1)/TransferChunkSize
}

func transferInitValid(in TransferInit, senderID string) bool {
	if !validTransferID(in.ID) || in.Size < 0 || in.Size > math.MaxInt64-chunkCount(in.Size)*TransferTagSize ||
		len(in.Targets) == 0 || len(in.Envelopes) != len(in.Targets)+1 || !validTransferCiphertext(in.Meta) {
		return false
	}
	if _, valid := fixedBytes(in.Signature, 64); !valid {
		return false
	}
	if _, valid := fixedBytes(in.Envelopes[senderID], 32+12+32+TransferTagSize); !valid {
		return false
	}
	seen := map[string]bool{senderID: true}
	for _, target := range in.Targets {
		if _, valid := fixedBytes(in.Envelopes[target], 32+12+32+TransferTagSize); !valid || !validTransferID(target) || seen[target] {
			return false
		}
		seen[target] = true
	}
	return true
}

func requireTargets(ctx context.Context, tx *sql.Tx, accountID string, targets []string) error {
	for _, id := range targets {
		if err := requireTransferDevice(ctx, tx, accountID, id); err != nil {
			if errors.Is(err, ErrTransferDeviceRequired) {
				return ErrTransferTargetUnavailable
			}
			return err
		}
	}
	return nil
}

func (s *Store) InitTransfer(ctx context.Context, token string, in TransferInit, now time.Time) (TransferItem, error) {
	return withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) (TransferItem, error) {
		if !transferInitValid(in, owner.DeviceID) {
			return TransferItem{}, ErrInvalid
		}
		item, err := loadTransfer(ctx, tx, owner, in.ID, now)
		if err == nil {
			if err := verifyTransferReplay(ctx, tx, owner, item, in); err != nil {
				return TransferItem{}, err
			}
			return item, nil
		}
		if !errors.Is(err, ErrTransferNotFound) {
			return TransferItem{}, err
		}
		if err := requireTargets(ctx, tx, owner.AccountID, in.Targets); err != nil {
			return TransferItem{}, err
		}
		targets, err := json.Marshal(in.Targets)
		if err != nil {
			return TransferItem{}, err
		}
		result, err := tx.ExecContext(ctx, `INSERT INTO relay_transfers(id,account_id,sender_id,targets,size,meta,signature)
			VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING`, in.ID, owner.AccountID, owner.DeviceID, string(targets), in.Size, in.Meta, in.Signature)
		if err != nil {
			return TransferItem{}, err
		}
		if err := requireChange(result, ErrTransferConflict); err != nil {
			return TransferItem{}, err
		}
		for id, envelope := range in.Envelopes {
			if _, err := tx.ExecContext(ctx, `INSERT INTO relay_transfer_grants(transfer_id,device_id,envelope) VALUES(?,?,?)`, in.ID, id, envelope); err != nil {
				return TransferItem{}, err
			}
		}
		return loadTransfer(ctx, tx, owner, in.ID, now)
	})
}

func verifyTransferReplay(ctx context.Context, tx *sql.Tx, owner Session, item TransferItem, in TransferInit) error {
	if item.SenderID != owner.DeviceID || item.Size != in.Size || item.Meta != in.Meta ||
		item.Signature != in.Signature || !slices.Equal(item.Targets, in.Targets) {
		return ErrTransferConflict
	}
	rows, err := tx.QueryContext(ctx, `SELECT device_id,envelope FROM relay_transfer_grants WHERE transfer_id = ?`, in.ID)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var id, envelope string
		if err := rows.Scan(&id, &envelope); err != nil {
			return err
		}
		if in.Envelopes[id] != envelope {
			return ErrTransferConflict
		}
	}
	return rows.Err()
}

const transferSelect = `SELECT t.id,t.sender_id,t.targets,t.size,t.meta,t.signature,g.envelope,t.committed_at,t.expires_at,
	(SELECT json_group_object(r.device_id,r.received_at)
	FROM relay_transfer_grants r WHERE r.transfer_id = t.id AND r.received_at > 0),t.next_chunk
	FROM relay_transfers t JOIN relay_transfer_grants g ON g.transfer_id = t.id
	WHERE g.device_id = ? AND t.account_id = ? AND t.canceled = 0`

type transferRow interface {
	Scan(...any) error
}

func readTransfer(row transferRow) (TransferItem, error) {
	var item TransferItem
	var targets, received string
	err := row.Scan(&item.ID, &item.SenderID, &targets, &item.Size, &item.Meta, &item.Signature,
		&item.Envelope, &item.CommittedAt, &item.ExpiresAt, &received, &item.NextChunk)
	if errors.Is(err, sql.ErrNoRows) {
		return TransferItem{}, ErrTransferNotFound
	}
	if err != nil {
		return TransferItem{}, err
	}
	if err := json.Unmarshal([]byte(targets), &item.Targets); err != nil {
		return TransferItem{}, err
	}
	if err := json.Unmarshal([]byte(received), &item.ReceivedBy); err != nil {
		return TransferItem{}, err
	}
	return item, nil
}

func loadTransfer(ctx context.Context, tx *sql.Tx, owner Session, id string, now time.Time) (TransferItem, error) {
	if !validTransferID(id) {
		return TransferItem{}, ErrTransferNotFound
	}
	return readTransfer(tx.QueryRowContext(ctx, transferSelect+`
		AND t.id = ? AND (t.expires_at > ? OR (t.committed_at = 0 AND t.sender_id = ?))`,
		owner.DeviceID, owner.AccountID, id, now.UnixMilli(), owner.DeviceID))
}

func (s *Store) GetTransfer(ctx context.Context, token, id string, now time.Time) (TransferItem, error) {
	return withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) (TransferItem, error) {
		return loadTransfer(ctx, tx, owner, id, now)
	})
}

func (s *Store) TransferItems(ctx context.Context, token, before string, now time.Time) (TransferPage, error) {
	var beforeTime int64
	var beforeID string
	if before != "" {
		encodedTime, id, ok := strings.Cut(before, ".")
		t, err := strconv.ParseInt(encodedTime, 10, 64)
		if !ok || err != nil || t <= 0 || !validTransferID(id) {
			return TransferPage{}, ErrInvalid
		}
		beforeTime, beforeID = t, id
	}
	return withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) (TransferPage, error) {
		rows, err := tx.QueryContext(ctx, transferSelect+`
			AND t.committed_at > 0 AND t.expires_at > ?
			AND (? = 0 OR (t.committed_at,t.id) < (?,?))
			ORDER BY t.committed_at DESC,t.id DESC LIMIT ?`, owner.DeviceID, owner.AccountID, now.UnixMilli(),
			beforeTime, beforeTime, beforeID, transferPageSize+1)
		if err != nil {
			return TransferPage{}, err
		}
		defer rows.Close()
		result := TransferPage{Items: []TransferItem{}}
		for rows.Next() {
			item, err := readTransfer(rows)
			if err != nil {
				return TransferPage{}, err
			}
			if len(result.Items) == transferPageSize {
				last := result.Items[len(result.Items)-1]
				result.NextCursor = strconv.FormatInt(last.CommittedAt, 10) + "." + last.ID
				break
			}
			result.Items = append(result.Items, item)
		}
		return result, rows.Err()
	})
}

func (s *Store) CommitTransfer(ctx context.Context, token, id string, now time.Time) (TransferItem, error) {
	return withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) (TransferItem, error) {
		item, err := loadTransfer(ctx, tx, owner, id, now)
		if err != nil {
			return TransferItem{}, err
		}
		if item.SenderID != owner.DeviceID {
			return TransferItem{}, ErrTransferNotFound
		}
		if item.CommittedAt > 0 {
			return item, nil
		}
		if item.NextChunk != chunkCount(item.Size) {
			return TransferItem{}, ErrTransferIncomplete
		}
		if err := requireTargets(ctx, tx, owner.AccountID, item.Targets); err != nil {
			return TransferItem{}, err
		}
		days, err := retentionDays(ctx, tx, owner.AccountID)
		if err != nil {
			return TransferItem{}, err
		}
		item.CommittedAt = now.UnixMilli()
		if item.CommittedAt <= 0 || !validRetentionDays(days, item.CommittedAt) {
			return TransferItem{}, ErrInvalid
		}
		item.ExpiresAt = item.CommittedAt + days*dayMS
		_, err = tx.ExecContext(ctx, `UPDATE relay_transfers SET committed_at = ?,expires_at = ? WHERE id = ?`,
			item.CommittedAt, item.ExpiresAt, id)
		return item, err
	})
}

func (s *Store) ReceiveTransfer(ctx context.Context, token, id string, now time.Time) error {
	_, err := withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) (struct{}, error) {
		item, err := loadTransfer(ctx, tx, owner, id, now)
		if err != nil {
			return struct{}{}, err
		}
		if item.SenderID == owner.DeviceID || item.CommittedAt == 0 {
			return struct{}{}, ErrTransferNotFound
		}
		_, err = tx.ExecContext(ctx, `UPDATE relay_transfer_grants SET received_at = ?
			WHERE transfer_id = ? AND device_id = ? AND received_at = 0`, now.UnixMilli(), id, owner.DeviceID)
		return struct{}{}, err
	})
	return err
}

func (s *Store) CancelTransfer(ctx context.Context, token, id string, now time.Time) error {
	_, err := withTransferDevice(ctx, s, token, true, func(tx *sql.Tx, owner Session) (struct{}, error) {
		item, err := loadTransfer(ctx, tx, owner, id, now)
		if errors.Is(err, ErrTransferNotFound) {
			return struct{}{}, nil
		}
		if err != nil {
			return struct{}{}, err
		}
		if item.SenderID != owner.DeviceID || item.CommittedAt > 0 {
			return struct{}{}, ErrTransferConflict
		}
		_, err = tx.ExecContext(ctx, `UPDATE relay_transfers SET canceled = 1 WHERE id = ?`, id)
		return struct{}{}, err
	})
	return err
}

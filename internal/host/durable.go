package host

import (
	"context"
	"slices"

	"github.com/renjiegod/godbot/internal/store"
	"github.com/renjiegod/godbot/internal/turns"
)

// durableStore keeps the engine's durable fields (turns.Store) as keyed fields of
// the team, one entity per row, the way the import stored state.json's botInbox,
// requests, works and abandonedWorks.
type durableStore struct{ r *Runtime }

var _ turns.Store = durableStore{}

func (d durableStore) Load(_ context.Context, field string) ([]turns.StoredRow, error) {
	var out []turns.StoredRow
	d.r.read(func(st *teamState) {
		rows := obj(st.fields[field])
		ids := st.order[field]
		for id := range rows {
			if !slices.Contains(ids, id) {
				ids = append(ids, id)
			}
		}
		for _, id := range ids {
			if value, ok := rows[id]; ok && value != nil {
				out = append(out, turns.StoredRow{ID: id, Data: mustJSON(value)})
			}
		}
	})
	return out, nil
}

// Save applies the changes and writes them in one transaction. A failed write
// takes the in-memory team back to what is stored.
func (d durableStore) Save(ctx context.Context, changes []turns.StoreChange) error {
	var effects []func(*store.WriteTx) error
	var boardTx *btx
	for _, change := range changes {
		move := change.Transfer
		b := d.r.board
		if move == nil || b == nil {
			continue
		}
		// Lock in the same order as ordinary board writes. A failed admission
		// must not leave the old turn without its card or its reply.
		b.mu.Lock()
		defer b.mu.Unlock()
		env := b.env()
		effects = append(effects, func(tx *store.WriteTx) error {
			boardTx = &btx{ctx: ctx, tx: tx.SessionTx()}
			return catch(func() { b.life.transfer(boardTx, env, move) })
		})
		break
	}
	err := d.r.change(ctx, func(st *teamState) error {
		for _, c := range changes {
			rows := st.objectField(c.Field)
			if c.Data == nil {
				if _, ok := rows[c.ID]; ok {
					delete(rows, c.ID)
					st.dropEntity(c.Field, c.ID)
				}
				continue
			}
			var value any
			if err := decode(c.Data, &value); err != nil {
				return err
			}
			rows[c.ID] = value
			st.touchEntity(c.Field, c.ID)
		}
		return nil
	}, effects...)
	if err == nil && boardTx != nil {
		for _, after := range boardTx.after {
			after()
		}
	}
	return err
}

// dropEntity removes an entity of a keyed field.
func (st *teamState) dropEntity(kind, id string) {
	key := [2]string{kind, id}
	delete(st.dirtyEntities, key)
	st.gone[key] = true
	st.order[kind] = slices.DeleteFunc(st.order[kind], func(other string) bool { return other == id })
}

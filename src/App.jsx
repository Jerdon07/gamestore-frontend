import { useRef, useState } from 'react'
import { api } from './api/client'
import { useGameStore } from './hooks/useGameStore'
import GameForm from './components/GameForm'
import Modal from './components/Modal'
import GameGrid from './components/GameGrid'

export default function App() {
  const { games, genres, loading, error, setError, reload } = useGameStore()
  // null, or { type: 'create' }, { type: 'edit', game }, { type: 'delete', game }
  const [dialog, setDialog] = useState(null)
  const [busy, setBusy] = useState(false)
  const latestEdit = useRef(0)

  function open(next) {
    latestEdit.current += 1 // discard any edit fetch still in flight
    setError(null)
    setDialog(next)
  }

  const close = () => open(null)

  // Run a write, then refetch: the server owns the data. Close only on success.
  async function mutate(action) {
    setBusy(true)
    try {
      setError(null)
      await action()
      await reload()
      setDialog(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  const save = (values) =>
    mutate(() =>
      dialog.type === 'edit' ? api.updateGame(dialog.game.id, values) : api.createGame(values),
    )

  // The list returns a genre name; editing needs genreId, so fetch the details.
  async function edit(id) {
    const request = ++latestEdit.current
    try {
      setError(null)
      const game = await api.getGame(id)
      if (request === latestEdit.current) setDialog({ type: 'edit', game })
    } catch (e) {
      if (request === latestEdit.current) setError(e.message)
    }
  }

  return (
    <main>
      <header>
        <h1>GameStore</h1>
        <p>Manage your game catalog</p>
        <button className="primary" onClick={() => open({ type: 'create' })}>Add game</button>
      </header>
      {error && !dialog && (
        <p role="alert">{error} <button onClick={() => reload()}>Retry</button></p>
      )}
      <section aria-label="Games" aria-busy={loading}>
        {loading ? (
          <p className="empty">Loading…</p>
        ) : error && games.length === 0 ? (
          <p className="empty">Games unavailable.</p>
        ) : (
          <GameGrid games={games} onEdit={edit} onDelete={(game) => open({ type: 'delete', game })} />
        )}
      </section>
      {dialog && (
        <Modal
          label={{ create: 'Add game', edit: 'Edit game', delete: 'Delete game' }[dialog.type]}
          busy={busy}
          onClose={close}
        >
          {error && <p role="alert">{error}</p>}
          {dialog.type === 'delete' ? (
            <div className="panel">
              <h2>Delete game</h2>
              <p>Delete “{dialog.game.name}”? This cannot be undone.</p>
              <div className="actions">
                <button onClick={close} disabled={busy}>Cancel</button>
                <button
                  className="danger"
                  disabled={busy}
                  onClick={() => mutate(() => api.deleteGame(dialog.game.id))}
                >
                  {busy ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </div>
          ) : (
            <GameForm
              game={dialog.game}
              genres={genres}
              saving={busy}
              onSubmit={save}
              onCancel={close}
            />
          )}
        </Modal>
      )}
    </main>
  )
}

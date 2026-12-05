import { useState } from 'react'
import { api } from './api/client'
import { useGameStore } from './hooks/useGameStore'
import GameForm from './components/GameForm'
import GameGrid from './components/GameGrid'

export default function App() {
  const { games, genres, loading, error, setError, reload } = useGameStore()
  const [editing, setEditing] = useState(null)

  // Run a write, then refetch: the server owns the data. Returns success.
  async function mutate(action) {
    try {
      setError(null)
      await action()
      await reload()
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  async function save(values) {
    const saved = await mutate(() =>
      editing ? api.updateGame(editing.id, values) : api.createGame(values),
    )
    if (saved) setEditing(null)
    return saved
  }

  // The list returns a genre name; editing needs genreId, so fetch the details.
  async function edit(id) {
    try {
      setError(null)
      setEditing(await api.getGame(id))
    } catch (e) {
      setError(e.message)
    }
  }

  async function remove(game) {
    if (!window.confirm(`Delete "${game.name}"?`)) return
    const deleted = await mutate(() => api.deleteGame(game.id))
    if (deleted && editing?.id === game.id) setEditing(null)
  }

  return (
    <main>
      <header>
        <h1>GameStore</h1>
        <p>Manage your game catalog</p>
      </header>
      {error && (
        <p role="alert">{error} <button onClick={() => reload()}>Retry</button></p>
      )}
      <div className="layout">
        <GameForm
          key={editing?.id ?? 'new'}
          game={editing}
          genres={genres}
          onSubmit={save}
          onCancel={() => setEditing(null)}
        />
        <section aria-label="Games" aria-busy={loading}>
          {loading ? (
            <p className="empty">Loading…</p>
          ) : error && games.length === 0 ? (
            <p className="empty">Games unavailable.</p>
          ) : (
            <GameGrid games={games} onEdit={edit} onDelete={remove} />
          )}
        </section>
      </div>
    </main>
  )
}

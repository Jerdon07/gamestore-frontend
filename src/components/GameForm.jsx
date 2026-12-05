import { useState } from 'react'

const empty = { name: '', genreId: '', price: '', releaseDate: '' }

// Limits mirror CreateGameDto / UpdateGameDto. The server remains the authority.
export default function GameForm({ game, genres, onSubmit, onCancel }) {
  const [values, setValues] = useState(game ?? empty)
  const [saving, setSaving] = useState(false)

  const bind = (name) => ({
    name,
    value: values[name],
    required: true,
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  })

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    const saved = await onSubmit({
      name: values.name.trim(),
      genreId: Number(values.genreId),
      price: Number(values.price),
      releaseDate: values.releaseDate,
    })
    setSaving(false)
    if (saved && !game) setValues(empty)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{game ? 'Edit game' : 'Add game'}</h2>
      <label>Name<input {...bind('name')} autoFocus={Boolean(game)} maxLength={50} pattern=".*\S.*" /></label>
      <label>Genre
        <select {...bind('genreId')}>
          <option value="">Select…</option>
          {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </label>
      <label>Price<input {...bind('price')} type="number" min="1" max="100" step="0.01" /></label>
      <label>Release date<input {...bind('releaseDate')} type="date" /></label>
      <button className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      {game && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  )
}

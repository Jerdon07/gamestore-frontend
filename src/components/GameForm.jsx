import { useState } from 'react'

const empty = { name: '', genreId: '', price: '', releaseDate: '' }

// Limits mirror CreateGameDto / UpdateGameDto. The server remains the authority.
export default function GameForm({ game, genres, saving, onSubmit, onCancel }) {
  const [values, setValues] = useState(game ?? empty)

  const bind = (name) => ({
    name,
    value: values[name],
    required: true,
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  })

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({
      name: values.name.trim(),
      genreId: Number(values.genreId),
      price: Number(values.price),
      releaseDate: values.releaseDate,
    })
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>{game ? 'Edit game' : 'Add game'}</h2>
      <label>Name<input {...bind('name')} maxLength={50} pattern=".*\S.*" /></label>
      <label>Genre
        <select {...bind('genreId')}>
          <option value="">Select…</option>
          {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </label>
      <label>Price<input {...bind('price')} type="number" min="1" max="100" step="0.01" /></label>
      <label>Release date<input {...bind('releaseDate')} type="date" /></label>
      <div className="actions">
        <button type="button" onClick={onCancel} disabled={saving}>Cancel</button>
        <button className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
      </div>
    </form>
  )
}

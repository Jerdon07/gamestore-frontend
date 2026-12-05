const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
// releaseDate is date-only; formatting in UTC stops it shifting a day west of Greenwich.
const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })

export default function GameGrid({ games, onEdit, onDelete }) {
  if (games.length === 0) return <p className="empty">No games yet. Forge your first one.</p>

  return (
    <ul className="grid">
      {games.map((g) => (
        <li className="card" key={g.id}>
          <span className="genre">{g.genre}</span>
          <h3>{g.name}</h3>
          <div className="meta">
            <span className="price">{money.format(g.price)}</span>
            <time dateTime={g.releaseDate}>{date.format(new Date(g.releaseDate))}</time>
          </div>
          <div className="actions">
            <button onClick={() => onEdit(g.id)} aria-label={`Edit ${g.name}`}>Edit</button>
            <button className="danger" onClick={() => onDelete(g)} aria-label={`Delete ${g.name}`}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  )
}

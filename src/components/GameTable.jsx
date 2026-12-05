const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export default function GameTable({ games, onEdit, onDelete }) {
  if (games.length === 0) return <p>No games yet.</p>

  return (
    <div className="scroll">
      <table>
        <thead>
          <tr><th>Name</th><th>Genre</th><th>Price</th><th>Released</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {games.map((g) => (
            <tr key={g.id}>
              <td>{g.name}</td>
              <td>{g.genre}</td>
              <td>{money.format(g.price)}</td>
              <td>{g.releaseDate}</td>
              <td>
                <button onClick={() => onEdit(g.id)}>Edit</button>
                <button onClick={() => onDelete(g)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

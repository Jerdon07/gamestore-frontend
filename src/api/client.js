// The only place that calls fetch. Components never see URLs or status codes.
async function request(path, { body, ...options } = {}) {
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const problem = await res.json().catch(() => null)
    // ASP.NET validation failures arrive as { errors: { Field: [messages] } }
    const details = Object.values(problem?.errors ?? {}).flat().join(' ')
    throw new Error(details || problem?.title || `Request failed (${res.status})`)
  }
  // PUT and DELETE return 204 with no body.
  return res.status === 204 ? null : res.json()
}

export const api = {
  getGames: (signal) => request('/games', { signal }),
  getGame: (id) => request(`/games/${id}`),
  getGenres: (signal) => request('/genres', { signal }),
  createGame: (game) => request('/games', { method: 'POST', body: game }),
  updateGame: (id, game) => request(`/games/${id}`, { method: 'PUT', body: game }),
  deleteGame: (id) => request(`/games/${id}`, { method: 'DELETE' }),
}

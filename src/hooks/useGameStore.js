import { useCallback, useEffect, useState } from 'react'
import { api } from '../api/client'

export function useGameStore() {
  const [games, setGames] = useState([])
  const [genres, setGenres] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async (signal) => {
    try {
      const [nextGames, nextGenres] = await Promise.all([api.getGames(signal), api.getGenres(signal)])
      setGames(nextGames)
      setGenres(nextGenres)
      setError(null)
    } catch (e) {
      if (e.name !== 'AbortError') setError(e.message)
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    // State is only set after the awaited requests settle.
    load(controller.signal)
    return () => controller.abort()
  }, [load])

  return { games, genres, loading, error, setError, reload: load }
}

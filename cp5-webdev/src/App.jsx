import React, { useEffect, useState } from 'react'
import Header from './components/header'
import MovieList from './components/MovieCard'
import { searchMovies, getMovieById } from './services/omdb'

export default function App() {
  const [query, setQuery] = useState('star')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  

  useEffect(() => {
    handleSearch()
  }, [])

  async function handleSearch() {
    if (!query) return
    setLoading(true)
    setError(null)
    try {
      const data = await searchMovies(query)
      if (data.Response === 'True') setMovies(data.Search)
      else {
        setMovies([])
        setError(data.Error)
      }
    } catch {
      setError('Erro de rede')
    } finally {
      setLoading(false)
    }
  }

  async function handleSelect(movie) {
    try {
      const details = await getMovieById(movie.imdbID)
      alert(`${details.Title}\\n\\n${details.Plot}`)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header query={query} setQuery={setQuery} onSearch={handleSearch} />
      <main className="flex-1 py-6">
        {loading && <div className="text-center">Carregando...</div>}
        {error && <div className="text-center text-red-500">{error}</div>}
        <MovieList movies={movies} onSelect={handleSelect} />
      </main>
      <footer className="p-4 text-center text-sm text-gray-500">
        Fonte: OMDb API
      </footer>
    </div>
  )
}

import MovieCard from './MovieCard'

export default function MovieList({ movies = [], onSelect }) {
  if (!movies || movies.length === 0) {
    return <div className="p-6 text-center text-gray-500">Nenhum filme encontrado.</div>
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} onSelect={onSelect} />
        ))}
      </div>
    </div>
  )
}
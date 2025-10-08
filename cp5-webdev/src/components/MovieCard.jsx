import React from 'react'


function MovieCard({ movie, onSelect }) {
return (
<div className="bg-white rounded-2xl shadow p-3 flex flex-col" onClick={() => onSelect?.(movie)}>
<div className="h-48 flex-shrink-0 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center">
{movie.Poster && movie.Poster !== 'N/A' ? (
<img src={movie.Poster} alt={movie.Title} className="h-full w-full object-cover" />
) : (
<div className="text-sm text-gray-500">Sem imagem</div>
)}
</div>
<div className="mt-3">
<h3 className="font-semibold text-sm">{movie.Title}</h3>
<p className="text-xs text-gray-500">{movie.Year}</p>
</div>
</div>
)
}

export default MovieCard
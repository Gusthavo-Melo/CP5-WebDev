const BASE = 'https://www.omdbapi.com/'
const KEY = import.meta.env.VITE_OMDB_API_KEY || 'http://www.omdbapi.com/?i=tt3896198&apikey=1cf19669'


export async function searchMovies(query, page = 1) {
if (!query) return { Search: [], totalResults: "0" }
const url = `${BASE}?s=${encodeURIComponent(query)}&page=${page}&apikey=${KEY}`
const res = await fetch(url)
const data = await res.json()
return data
}


export async function getMovieById(imdbID) {
const url = `${BASE}?i=${imdbID}&plot=short&apikey=${KEY}`
const res = await fetch(url)
return res.json()
}
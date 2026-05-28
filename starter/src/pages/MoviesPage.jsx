import { useState } from 'react'
import moviesData from '../utils/movies'

function MoviesPage() {
    const [movies, setMovies] = useState(moviesData)

    const [title, setTitle] = useState('')
    const [director, setDirector] = useState('')
    const [genre, setGenre] = useState('')
    const [watched, setWatched] = useState(false)

    // ADD movie
    const handleAddMovie = (e) => {
        e.preventDefault()

        if (title.trim() === '' || director.trim() === '') return

        const newMovie = {
            id: Date.now(),
            title,
            director,
            genre,
            watched
        }

        setMovies([...movies, newMovie])

        setTitle('')
        setDirector('')
        setGenre('')
        setWatched(false)
    }

    // TOGGLE watched
    const toggleWatched = (id) => {
        const updated = movies.map(movie =>
            movie.id === id
                ? { ...movie, watched: !movie.watched }
                : movie
        )

        setMovies(updated)
    }

    // DELETE movie
    const deleteMovie = (id) => {
        const filtered = movies.filter(movie => movie.id !== id)
        setMovies(filtered)
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Movies
            </h1>

            {/* ADD FORM */}
            <form onSubmit={handleAddMovie} className="mb-6 space-y-3">
                <input
                    className="border p-2 w-full"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    className="border p-2 w-full"
                    placeholder="Director"
                    value={director}
                    onChange={(e) => setDirector(e.target.value)}
                />

                <input
                    className="border p-2 w-full"
                    placeholder="Genre"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                />

                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={watched}
                        onChange={(e) => setWatched(e.target.checked)}
                    />
                    Watched
                </label>

                <button
                    className="bg-green-600 text-white px-4 py-2 rounded"
                    type="submit"
                >
                    Add Movie
                </button>
            </form>

            {/* READ LIST */}
            <div className="space-y-4">
                {movies.map(movie => (
                    <div
                        key={movie.id}
                        className="border p-4 rounded shadow"
                    >
                        <h2 className="text-xl font-semibold">
                            {movie.title}
                        </h2>

                        <p>Director: {movie.director}</p>
                        <p>Genre: {movie.genre}</p>
                        <p>
                            Status: {movie.watched ? 'Watched' : 'Not Watched'}
                        </p>

                        <div className="flex gap-3 mt-3">
                            <button
                                onClick={() => toggleWatched(movie.id)}
                                className="bg-blue-500 text-white px-3 py-1 rounded"
                            >
                                Toggle
                            </button>

                            <button
                                onClick={() => deleteMovie(movie.id)}
                                className="bg-red-500 text-white px-3 py-1 rounded"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MoviesPage
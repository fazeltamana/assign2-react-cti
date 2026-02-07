import MovieItem from "./MovieItem";

export default function MovieList({ movies, onDeleteMovie , onToggleWatched}) {
    if (movies.length === 0) {
            return <p className="empty">No movies yet. Add your first movie ✅</p>;
    }
    return(
        <ul className="list">
            {movies.map(movie => (
                <MovieItem key={movie.id} movie={movie} onDelete={onDeleteMovie} onToggleWatched={onToggleWatched}/>
            ))}
        </ul>
    )
}
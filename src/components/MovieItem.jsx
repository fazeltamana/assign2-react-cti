export default function MovieItem({ movie, onDelete, onToggleWatched }) {
    return (
      <li className={`item ${movie.watchedStatus === "Watched" ? "watched" : ""}`}>
        <div>
          <div className="itemTitle">{movie.title}</div>
          <div className="itemMeta">{movie.genre}</div>
        </div>
  
        <div className="itemRight">
          <button className={`btn sm ${movie.watchedStatus === "Watched" ? "secondary" : "primary"}`} onClick={() => onToggleWatched(movie.id)}>
            {movie.watchedStatus === "Watched" ? "Mark as Unwatched" : "Mark as Watched"}
          </button>
          <button className="btn sm danger" onClick={() => onDelete(movie.id)}>
            Delete
          </button>
        </div>
      </li>
    );
}
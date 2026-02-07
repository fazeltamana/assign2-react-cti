import { useState } from 'react'
import MovieList from './components/MovieList'
import MovieForm from './components/MovieForm'
import Card from './components/Card'
import Filter from './components/Filter'
import Summary from './components/Summary'
import './App.css'
function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
function App() {
  const [movies, setMovies] = useState([
    { id: 1, title: "Inception", genre: "Sci-Fi", watchedStatus: "Unwatched" },
    { id: 2, title: "Titanic", genre: "Drama", watchedStatus: "Watched" },
    { id: 3, title: "Turtles All The Way Down", genre: "Romance", watchedStatus: "Watched" },
  ]);
  const GENRES = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance"];
  const [filter, setFilter] = useState("All");
  const filteredMovies = GENRES.reduce((acc, genre) => {
    acc[genre] = movies.filter((m) => m.genre === genre);
    return acc;
  }, {});
  const totalMovies = movies.length;
  const watchedCount = movies.filter((m) => m.watchedStatus === "Watched").length;
  const unwatchedCount = movies.length - watchedCount;
  const warning = watchedCount===totalMovies && totalMovies > 10;
  const visibleMovies =
    filter === "All" ? movies : movies.filter((m) => m.watchedStatus === filter);
  function handleToggleWatched(id) {
    setMovies(movies.map(movie =>
      movie.id === id
        ? { ...movie, watchedStatus: movie.watchedStatus === "Watched" ? "Unwatched" : "Watched" }
        : movie
    ))
  }
  function handleAddMovie(data) {
    const newMovie = {
      id: createId(),
      ...data,
    };

    setMovies((prev) => [newMovie, ...prev]);
  }

  function handleDeleteMovie(id) {
    setMovies((prev) => prev.filter((m) => m.id !== id));
  }
  return (
    <div className="container">
      <div className="page">
        <header className="header">
          <div>
            <h1 className="title">Movie Watchlist Manager</h1>
            <p className="subtitle">Week 2 Assignment Project</p>
          </div>
        </header>
        <Summary totalMovies={totalMovies} watchedCount={watchedCount} 
        unwatchedCount={unwatchedCount} filteredMovies={filteredMovies} warning={warning} />
        <Card title="Add New Movie">
           <MovieForm onAddMovie={handleAddMovie} />
        </Card>
        <Card
          title="Movies"
          right={<Filter filter={filter} onChange={setFilter} />}
        >
        <MovieList movies={visibleMovies} onDeleteMovie={handleDeleteMovie} onToggleWatched={handleToggleWatched} />
        </Card>
        <footer className="footer">
          <div className="footer-row">
              <div>© {new Date().getFullYear()} Week 2 topics: state, events, conditional rendering, lists, keys, and derived state.</div>
              <div>Built by: Tamana Fazel</div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App

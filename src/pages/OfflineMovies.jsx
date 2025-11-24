import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import "../css/Offline.css";

function OfflineMovies() {
  const { offlineMovies } = useMovieContext();

  if (offlineMovies.length > 0) {
    return (
      <div className="offline">
        <h2>Saved Offline Movies</h2>
        <div className="movies-grid">
          {offlineMovies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="offline-empty">
      <h2>No Offline Movies Saved</h2>
      <p>Click “Save Offline” to store movies for later.</p>
    </div>
  );
}

export default OfflineMovies;

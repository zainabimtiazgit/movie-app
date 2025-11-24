import { createContext, useState, useEffect, useContext } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favorite, setFavorite] = useState(() => {

    const storedFavs = localStorage.getItem("favorites");
    return storedFavs ? JSON.parse(storedFavs) : [];
  });

  
  const [offlineMovies, setOfflineMovies] = useState(() => {
    const storedOffline = localStorage.getItem("offlineMovies");
    return storedOffline ? JSON.parse(storedOffline) : [];
  });

  
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorite));
  }, [favorite]);

 
  useEffect(() => {
    localStorage.setItem("offlineMovies", JSON.stringify(offlineMovies));
  }, [offlineMovies]);


  const addToFavorites = (movie) => {
    if (!favorite.some((m) => m.id === movie.id)) {
      setFavorite((prev) => [...prev, movie]);
    }
  };

  const removeFromFavorites = (movieId) => {
    setFavorite((prev) => prev.filter((m) => m.id !== movieId));
  };

  const isFavorite = (movieId) => {
    return favorite.some((m) => m.id === movieId);
  };

  const addToOffline = (movie) => {
    if (!offlineMovies.some((m) => m.id === movie.id)) {
      setOfflineMovies((prev) => [...prev, movie]);
    }
  };

  const removeFromOffline = (movieId) => {
    setOfflineMovies((prev) => prev.filter((m) => m.id !== movieId));
  };

  const isOffline = (movieId) => {
    return offlineMovies.some((m) => m.id === movieId);
  };

  return (
    <MovieContext.Provider
      value={{
        favorite,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        offlineMovies,
        addToOffline,
        removeFromOffline,
        isOffline,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContext;

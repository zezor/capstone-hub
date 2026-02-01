import React, { useState } from "react";
import { searchMovies, getMovieDetails } from "../../services/movieAPI";

export default function MovieDatabase() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    const results = await searchMovies(query);
    setMovies(results);
    setSelectedMovie(null);
    setLoading(false);
  };

  const handleSelectMovie = async (id) => {
    const details = await getMovieDetails(id);
    setSelectedMovie(details);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Movie Database</h1>

      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Search movies"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="p-2 border rounded flex-1"
        />
        <button onClick={handleSearch} className="bg-blue-500 text-white px-3 py-2 rounded">
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}

      {!selectedMovie && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="bg-white p-2 rounded shadow cursor-pointer"
              onClick={() => handleSelectMovie(movie.imdbID)}
            >
              <img src={movie.Poster} alt={movie.Title} className="w-full h-48 object-cover rounded" />
              <h3 className="font-bold mt-2">{movie.Title}</h3>
              <p>{movie.Year}</p>
            </div>
          ))}
        </div>
      )}

      {selectedMovie && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-2xl font-bold mb-2">{selectedMovie.Title}</h2>
          <img src={selectedMovie.Poster} alt={selectedMovie.Title} className="w-48 mb-2" />
          <p>{selectedMovie.Plot}</p>
          <p>Cast: {selectedMovie.Actors}</p>
          <p>Rating: {selectedMovie.imdbRating}</p>
          <button onClick={() => setSelectedMovie(null)} className="mt-2 bg-gray-500 text-white px-3 py-1 rounded">
            Back
          </button>
        </div>
      )}
    </div>
  );
}

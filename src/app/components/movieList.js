import MovieCard from "./movieCard";

export default function MovieList({ movies }) {
  return (
    <div className="flex flex-wrap gap-4 mt-6">
      {movies.length > 0 ? (
        movies.map((movie, index) => <MovieCard key={index} movie={movie} />)
      ) : (
        <p>No movies found.</p>
      )}
    </div>
  );
}

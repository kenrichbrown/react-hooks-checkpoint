export default function MovieCard({ movie }) {
  return (
    <div className="border rounded-lg shadow-md p-4 w-60">
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="w-full h-80 object-cover rounded"
      />
      <h2 className="text-xl font-bold mt-2">{movie.title}</h2>
      <p className="text-gray-600">{movie.description}</p>
      <p className="mt-1 font-semibold">⭐ {movie.rating}</p>
    </div>
  );
}

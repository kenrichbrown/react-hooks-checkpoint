export default function Filter({
  titleFilter,
  setTitleFilter,
  rateFilter,
  setRateFilter,
}) {
  return (
    <div className="flex gap-4 mt-4">
      {/* Title Filter */}
      <input
        type="text"
        placeholder="Search by title..."
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
        className="border p-2 rounded w-60"
      />

      {/* Rate Filter */}
      <input
        type="number"
        placeholder="Min rating"
        value={rateFilter}
        onChange={(e) => setRateFilter(e.target.value)}
        className="border p-2 w-40 rounded"
        min="0"
        max="10"
      />
    </div>
  );
}

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="w-full mt-6 mb-6 px-4">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search memes..."
        className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
      />
    </div>
  );
}

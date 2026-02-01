import { useState } from "react";
import { searchBooks } from "../../services/bookAPI";

export default function BookLibrary() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  const handleSearch = async () => {
    const data = await searchBooks(query);
    setBooks(data);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Book Library</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1"
          placeholder="Search books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-purple-600 text-white px-4 rounded" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {books.map((book) => (
          <div key={book.id} className="bg-white p-3 rounded shadow">
            <h2 className="font-bold">{book.volumeInfo.title}</h2>
            <p className="text-sm">{book.volumeInfo.authors?.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

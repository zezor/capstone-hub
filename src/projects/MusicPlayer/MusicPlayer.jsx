import { useState } from "react";
import { searchTracks } from "../../services/musicAPI";

export default function MusicPlayer() {
  const [query, setQuery] = useState("");
  const [tracks, setTracks] = useState([]);

  const handleSearch = async () => {
    const data = await searchTracks(query);
    setTracks(data);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Music Player</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1"
          placeholder="Search tracks..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-green-700 text-white px-4 rounded" onClick={handleSearch}>
          Search
        </button>
      </div>

      {tracks.map((track) => (
        <div key={track.id} className="bg-white p-3 rounded shadow mb-2">
          <p className="font-bold">{track.name}</p>
          <p className="text-sm">{track.artists[0].name}</p>
        </div>
      ))}
    </div>
  );
}

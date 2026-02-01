import { useState } from "react";
import { searchDestinations } from "../../services/travelAPI";

export default function TravelPlanner() {
  const [query, setQuery] = useState("");
  const [destinations, setDestinations] = useState([]);

  const handleSearch = async () => {
    const data = await searchDestinations(query);
    setDestinations(data);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Travel Planner</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1"
          placeholder="Search destinations..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-orange-600 text-white px-4 rounded" onClick={handleSearch}>
          Search
        </button>
      </div>

      {destinations.map((d, idx) => (
        <div key={idx} className="bg-white p-3 rounded shadow mb-2">
          <p className="font-bold">{d.result_object?.name}</p>
          <p className="text-sm">{d.result_object?.location_string}</p>
        </div>
      ))}
    </div>
  );
}

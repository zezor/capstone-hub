import { useState } from "react";
import { searchRecipes } from "../../services/recipeAPI";

export default function RecipeFinder() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    const data = await searchRecipes(query);
    setRecipes(data);
    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Recipe Finder</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded flex-1"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-green-600 text-white px-4 rounded" onClick={handleSearch}>
          Search
        </button>
      </div>

      {loading && <p>Loading recipes...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recipes.map((recipe, idx) => (
          <div key={idx} className="bg-white p-4 rounded shadow">
            <img src={recipe.image} alt={recipe.label} className="rounded mb-2" />
            <h2 className="font-bold">{recipe.label}</h2>
            <p className="text-sm">Calories: {Math.round(recipe.calories)}</p>
            <a href={recipe.url} target="_blank" rel="noreferrer" className="text-blue-500 underline">
              View Recipe
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

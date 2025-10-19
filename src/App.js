import { useEffect, useState } from "react";
import axios from "axios";
import AddRecipeForm from "./components/AddRecipeForm";
import RecipeList from "./components/RecipeList";
import api from './api';

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

  const fetchRecipes = async (query = "") => {
    try {
      const endpoint = query
        ? `/recipes/search?q=${query}`
        : `/recipes`;
      const res = await api.get(endpoint);
      setRecipes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes(search);
  };

  const handleAddRecipe = (newRecipe) => {
    setRecipes((prev) => [newRecipe, ...prev]); // thêm vào đầu danh sách
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-center mb-6 text-orange-700">
          🍳 Recipe Sharing App
        </h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <input
            type="text"
            placeholder="Search recipes..."
            className="flex-grow p-3 rounded-xl border-2 border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="submit"
            className="px-5 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition"
          >
            Search
          </button>
        </form>

        {/* Add Recipe Form */}
        <AddRecipeForm onAdd={handleAddRecipe} />

        {/* Recipe List */}
        <RecipeList recipes={recipes} />
      </div>
    </div>
  );
}

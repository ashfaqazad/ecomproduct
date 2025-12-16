"use client";
import { useEffect, useState } from "react";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchCategories() {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data.categories);
    }
    fetchCategories();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-indigo-700">
        🗂️ Product Categories
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((c) => (
          <div key={c.id} className="bg-white rounded-lg shadow-md p-4 text-center hover:shadow-lg transition">
            <img src={c.image} alt={c.name} className="w-full h-40 object-cover rounded-md mb-3" />
            <h3 className="font-semibold text-gray-900">{c.name}</h3>
          </div>
        ))}
      </div>
    </main>
  );
}

"use client";
import { useEffect, useState } from "react";

export default function TrendingDeals() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchDeals() {
      const res = await fetch("/api/trending");
      const data = await res.json();
      setProducts(data.products);
    }
    fetchDeals();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-indigo-700">
        🔥 Trending Deals
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-lg shadow-md p-4">
            <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded-md mb-3" />
            <h3 className="font-semibold text-gray-900">{p.name}</h3>
            <p className="text-indigo-600 font-bold">{p.price}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

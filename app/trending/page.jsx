"use client";

import { Flame, Download, Star } from "lucide-react";

const trendingCategories = [
  "Instagram Templates",
  "AI Icons Pack",
  "Business PowerPoint",
  "Excel Budget Planner",
  "Marketing eBooks",
];

const trendingProducts = [
  {
    id: 1,
    title: "Instagram Post Templates Pack",
    category: "Instagram Templates",
    rating: 4.8,
    downloads: "22.1K",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600",
  },
  {
    id: 2,
    title: "AI Gradient Icons – 500+ Pack",
    category: "AI Icons Pack",
    rating: 4.7,
    downloads: "18.9K",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
  },
  {
    id: 3,
    title: "Modern Business PowerPoint",
    category: "Business PowerPoint",
    rating: 4.9,
    downloads: "15.4K",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600",
  },
  {
    id: 4,
    title: "Excel Budget Planner 2024",
    category: "Excel Budget Planner",
    rating: 4.6,
    downloads: "9.8K",
    image: "https://images.unsplash.com/photo-1614028674026-a65e31bfd27c?w=600",
  },
  {
    id: 5,
    title: "Digital Marketing eBook",
    category: "Marketing eBooks",
    rating: 4.8,
    downloads: "11.2K",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600",
  },
];

export default function TrendingPage() {
  return (
    <section className="bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-3">
            <Flame className="h-7 w-7 text-orange-300" />
            <h1 className="text-3xl font-bold">Trending Resources</h1>
          </div>
          <p className="text-purple-100 max-w-xl">
            Most downloaded and popular digital products right now.
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-3 mb-10">
          {trendingCategories.map((cat, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full bg-white border text-gray-700 font-medium
                         hover:bg-purple-600 hover:text-white transition cursor-pointer"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trendingProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">
                <span className="text-sm text-purple-600 font-medium">
                  {product.category}
                </span>

                <h3 className="font-semibold text-lg mt-1">
                  {product.title}
                </h3>

                <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    {product.rating}
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    {product.downloads}
                  </div>
                </div>

                <button className="mt-5 w-full py-2 rounded-lg bg-gradient-to-r
                                   from-purple-600 to-blue-600 text-white font-medium
                                   hover:shadow-lg transition">
                  Download Free
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

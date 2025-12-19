"use client";

import { Sparkles, Download, Star, Calendar } from "lucide-react";

const newReleaseCategories = [
  "Resume Templates",
  "PowerPoint",
  "Social Media Kits",
  "Excel Templates",
  "Branding Packs",
];

const newReleaseProducts = [
  {
    id: 1,
    title: "Professional Resume Template 2024",
    category: "Resume Templates",
    rating: 4.9,
    downloads: "12.3K",
    released: "2 days ago",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600",
  },
  {
    id: 2,
    title: "Startup Pitch Deck PowerPoint",
    category: "PowerPoint",
    rating: 4.8,
    downloads: "9.6K",
    released: "3 days ago",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600",
  },
  {
    id: 3,
    title: "Instagram Growth Kit – 2024",
    category: "Social Media Kits",
    rating: 4.7,
    downloads: "8.4K",
    released: "5 days ago",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600",
  },
  {
    id: 4,
    title: "Advanced Excel Finance Template",
    category: "Excel Templates",
    rating: 4.6,
    downloads: "6.9K",
    released: "1 week ago",
    image: "https://images.unsplash.com/photo-1614028674026-a65e31bfd27c?w=600",
  },
  {
    id: 5,
    title: "Complete Startup Branding Pack",
    category: "Branding Packs",
    rating: 4.9,
    downloads: "7.2K",
    released: "1 week ago",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600",
  },
];

export default function NewReleasesPage() {
  return (
    <section className="bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="h-7 w-7 text-yellow-300" />
            <h1 className="text-3xl font-bold">New Releases</h1>
          </div>
          <p className="text-purple-100 max-w-xl">
            Freshly added digital products you shouldn’t miss.
          </p>
        </div>
      </div>

      {/* Filters / Categories */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-3 mb-10">
          {newReleaseCategories.map((cat, i) => (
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
          {newReleaseProducts.map((product) => (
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

                <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    {product.rating}
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    {product.downloads}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {product.released}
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

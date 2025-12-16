"use client";
import { useState } from "react";
import { Sparkles, TrendingUp, Filter, ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                SmartShop AI
              </h1>
              <p className="text-xs text-gray-500">AI-Powered Shopping</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/trending"
              className="text-gray-700 hover:text-indigo-600 transition flex items-center gap-2"
            >
              <TrendingUp className="w-4 h-4" /> Trending Deals
            </Link>
            <Link
              href="/categories"
              className="text-gray-700 hover:text-indigo-600 transition flex items-center gap-2"
            >
              <Filter className="w-4 h-4" /> Categories
            </Link>
            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" /> Wishlist
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-3">
              <Link
                href="/trending"
                className="text-gray-700 hover:text-indigo-600 transition flex items-center gap-2 py-2"
              >
                <TrendingUp className="w-4 h-4" /> Trending Deals
              </Link>
              <Link
                href="/categories"
                className="text-gray-700 hover:text-indigo-600 transition flex items-center gap-2 py-2"
              >
                <Filter className="w-4 h-4" /> Categories
              </Link>
              <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition flex items-center gap-2 justify-center">
                <ShoppingCart className="w-4 h-4" /> Wishlist
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

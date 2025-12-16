"use client";



import React, { useState } from 'react';
import { Search, Sparkles, TrendingUp, Zap, ShoppingCart, Star, ExternalLink, MessageSquare, Filter, Menu, X } from 'lucide-react';

export default function SmartShopAI() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [products, setProducts] = useState([]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  // const [searchQuery, setSearchQuery] = useState("");
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");




  // const handleSearch = async () => {
  //   if (!searchQuery.trim()) return;
  //   setIsSearching(true);

  //   const res = await fetch("/api/search", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ query: searchQuery }),
  //   });
  //   const data = await res.json();
  //   setProducts(data.products);

  //   setIsSearching(false);
  // };


  const handleSearch = async () => {
    if (!searchQuery.trim() && !description.trim()) return;

    setIsSearching(true);

    // 🧠 AI-style combined query
    let aiQuery = "";

    if (searchQuery) {
      aiQuery += searchQuery;
    }

    if (category) {
      aiQuery += ` in ${category}`;
    }

    if (budget) {
      aiQuery += ` under Rs ${budget}`;
    }

    if (description) {
      aiQuery += `. Requirements: ${description}`;
    }

    // Example final query:
    // "Best Budget Phone in Smartphones under Rs 30000. Requirements: gaming + good camera"

    console.log("AI QUERY →", aiQuery);

    // 👇 Abhi dummy API call (AI baad me)
    const res = await fetch("/api/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        aiQuery,        // 👈 combined AI query
        raw: {
          searchQuery,
          budget,
          category,
          description,
        },
      }),
    });

    const data = await res.json();
    setProducts(data.products);

    setIsSearching(false);
  };




  const handleChatSubmit = async () => {
    if (!chatInput.trim()) return;

    const userMessage = { role: 'user', content: chatInput };
    setChatMessages([...chatMessages, userMessage]);
    setChatInput('');

    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1000));
    const aiMessage = {
      role: 'assistant',
      content: `Main aapki madad kar sakta hoon! "${chatInput}" ke liye kuch best options recommend kar raha hoon. Aap specific budget ya features bata sakte hain?`
    };
    setChatMessages(prev => [...prev, aiMessage]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">







      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Smart Shopping <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">with AI</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Just type what you need — AI finds the best products and deals for you instantly        </p>
        </div>




        {/* AI Search Bar */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type your need... e.g. best phone, budget earbuds, smart watch..."
              className="w-full pl-12 pr-32 py-4 text-lg rounded-2xl border-2 border-gray-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none transition shadow-lg"
            />

            <button
              onClick={handleSearch}   // 👈 logic baad me
              disabled={isSearching}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-xl hover:shadow-lg transition flex items-center gap-2 disabled:opacity-50"
            >
              {isSearching ? "Searching..." : "Search"}
            </button>
          </div>

          {/* Quick Suggestions */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {["Best Budget Phone", "Gaming Laptop", "Wireless Earbuds", "Smart Watch"].map(
              (tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)} // 👈 sirf input fill
                  className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:border-indigo-600 hover:text-indigo-600 transition"
                >
                  {tag}
                </button>
              )
            )}
          </div>
        </div>




        {/* AI Requirements Form */}
        <div className="max-w-3xl mx-auto mt-6">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Tell AI your requirements
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              The more details you provide, the better results AI will find for you.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Budget */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Budget (optional)
                </label>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. 30000"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 outline-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category (optional)
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 outline-none"
                >
                  <option value="">Select category</option>
                  <option>Smartphones</option>
                  <option>Laptops</option>
                  <option>Earbuds</option>
                  <option>Smart Watches</option>
                  <option>Accessories</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Describe your needs
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Gaming ke liye, camera acha ho, battery long ho..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 outline-none resize-none"
              />
            </div>

            <p className="text-xs text-gray-500 mt-3">
              🤖 AI will use this information to find the best matching products for you.
            </p>
          </div>
        </div>




        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: Sparkles, title: "AI-Powered Search", desc: "Natural language mein search karein" },
            { icon: Zap, title: "Real-time Prices", desc: "Latest deals aur discounts" },
            { icon: TrendingUp, title: "Smart Comparison", desc: "AI se best options compare karein" }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      {products.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">AI Recommendations</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover group-hover:scale-110 transition duration-300" />


                  {product.originalPrice && product.price && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      {Math.round(
                        ((parseFloat(product.originalPrice.replace(/[₹,]/g, '')) -
                          parseFloat(product.price.replace(/[₹,]/g, ''))) /
                          parseFloat(product.originalPrice.replace(/[₹,]/g, ''))) *
                        100
                      )}
                      % OFF
                    </div>
                  )}



                  {/* <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    {Math.round(((parseFloat(product.originalPrice.replace(/[₹,]/g, '')) - parseFloat(product.price.replace(/[₹,]/g, ''))) / parseFloat(product.originalPrice.replace(/[₹,]/g, ''))) * 100)}% OFF
                  </div>
                  */}

                </div>
                <div className="p-4">
                  <p className="text-xs text-indigo-600 font-semibold mb-1">{product.category}</p>
                  <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h4>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{product.rating}</span>
                    <span className="text-xs text-gray-500">({product.reviews})</span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-xl font-bold text-gray-900">{product.price}</span>
                    <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    View on {product.affiliate}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* AI Chat Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition z-40"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* AI Chat Widget */}
      {showChat && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl z-40 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-semibold">AI Shopping Assistant</h3>
              </div>
              <button onClick={() => setShowChat(false)} className="hover:bg-white/20 rounded p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>


          <div className="h-96 overflow-y-auto p-4 space-y-3">
            {chatMessages.length === 0 ? (
              <div className="text-center text-gray-500 mt-8">
                <Sparkles className="w-12 h-12 mx-auto mb-3 text-indigo-600" />
                <p>Kya aapko koi product dhundne mein madad chahiye?</p>
              </div>
            ) : (
              chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                    {msg.content}
                  </div>
                </div>
              ))
            )}
          </div>


          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
                placeholder="Apna sawaal puchein..."
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-indigo-600"
              />
              <button
                onClick={handleChatSubmit}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-bold">SmartShop AI</span>
              </div>
              <p className="text-sm">AI-powered affiliate marketplace jo aapko best deals dhundne mein madad karta hai.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Electronics</a></li>
                <li><a href="#" className="hover:text-white transition">Fashion</a></li>
                <li><a href="#" className="hover:text-white transition">Home & Kitchen</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Affiliate Disclosure</h4>
              <p className="text-sm">We earn commission from purchases made through our affiliate links.</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>© 2024 SmartShop AI. Made with AI & ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  );
}




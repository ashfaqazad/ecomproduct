





// "use client";



// import React, { useState } from 'react';
// import { Search, Download, TrendingUp, Star, Menu, X, Filter, Grid, List, ChevronDown, Eye, Heart, Share2, Clock } from 'lucide-react';

// const FreeDigitalProductsWebsite = () => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [viewMode, setViewMode] = useState('grid');
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [sortBy, setSortBy] = useState('popular');

//   const categories = [
//     { id: 'all', name: 'All Products', icon: '🎯', count: 450 },
//     { id: 'resume', name: 'Resume Templates', icon: '📄', count: 85 },
//     { id: 'presentation', name: 'PowerPoint', icon: '📊', count: 120 },
//     { id: 'social', name: 'Social Media', icon: '📱', count: 95 },
//     { id: 'excel', name: 'Excel Templates', icon: '📈', count: 60 },
//     { id: 'ebooks', name: 'Free eBooks', icon: '📚', count: 45 },
//     { id: 'graphics', name: 'Graphics & Icons', icon: '🎨', count: 45 }
//   ];

//   const products = [
//     {
//       id: 1,
//       title: 'Professional Resume Template 2024',
//       category: 'resume',
//       downloads: 15420,
//       rating: 4.8,
//       image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=300&fit=crop',
//       isPremium: false,
//       views: 23500,
//       uploadDate: '2 days ago'
//     },
//     {
//       id: 2,
//       title: 'Modern Business PowerPoint',
//       category: 'presentation',
//       downloads: 12350,
//       rating: 4.9,
//       image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
//       isPremium: false,
//       views: 18900,
//       uploadDate: '5 days ago'
//     },
//     {
//       id: 3,
//       title: 'Instagram Post Templates Pack',
//       category: 'social',
//       downloads: 22100,
//       rating: 4.7,
//       image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
//       isPremium: false,
//       views: 31200,
//       uploadDate: '1 day ago'
//     },
//     {
//       id: 4,
//       title: 'Excel Budget Planner 2024',
//       category: 'excel',
//       downloads: 9800,
//       rating: 4.6,
//       image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop',
//       isPremium: false,
//       views: 14500,
//       uploadDate: '3 days ago'
//     },
//     {
//       id: 5,
//       title: 'Digital Marketing eBook',
//       category: 'ebooks',
//       downloads: 7650,
//       rating: 4.9,
//       image: 'https://images.unsplash.com/photo-1516414447565-b14be0adf13e?w=400&h=300&fit=crop',
//       isPremium: false,
//       views: 11200,
//       uploadDate: '1 week ago'
//     },
//     {
//       id: 6,
//       title: 'Premium Icon Set - 500+ Icons',
//       category: 'graphics',
//       downloads: 18900,
//       rating: 4.8,
//       image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=300&fit=crop',
//       isPremium: false,
//       views: 25600,
//       uploadDate: '4 days ago'
//     }
//   ];

//   const filteredProducts = products.filter(product => {
//     const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
//     const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   const sortedProducts = [...filteredProducts].sort((a, b) => {
//     if (sortBy === 'popular') return b.downloads - a.downloads;
//     if (sortBy === 'rating') return b.rating - a.rating;
//     if (sortBy === 'recent') return 0;
//     return 0;
//   });

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
//       {/* Header */}
//       <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-purple-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             <div className="flex items-center space-x-3">
//               <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-xl">
//                 <Download className="h-6 w-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//                   FreebieCentral
//                 </h1>
//                 <p className="text-xs text-gray-500">Download Premium Resources</p>
//               </div>
//             </div>

//             {/* Desktop Navigation */}
//             <nav className="hidden md:flex items-center space-x-8">
//               <a href="#" className="text-gray-700 hover:text-purple-600 font-medium transition">Home</a>
//               <a href="#" className="text-gray-700 hover:text-purple-600 font-medium transition">Categories</a>
//               <a href="#" className="text-gray-700 hover:text-purple-600 font-medium transition">Trending</a>
//               <a href="#" className="text-gray-700 hover:text-purple-600 font-medium transition">New Releases</a>
//             </nav>

//             <div className="hidden md:flex items-center space-x-3">
//               <button className="px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg font-medium transition">
//                 Sign In
//               </button>
//               <button className="px-5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition transform hover:scale-105">
//                 Upload
//               </button>
//             </div>

//             {/* Mobile Menu Button */}
//             <button 
//               className="md:hidden p-2 rounded-lg hover:bg-gray-100"
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             >
//               {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>

//           {/* Mobile Menu */}
//           {mobileMenuOpen && (
//             <div className="md:hidden py-4 border-t">
//               <nav className="flex flex-col space-y-3">
//                 <a href="#" className="px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg">Home</a>
//                 <a href="#" className="px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg">Categories</a>
//                 <a href="#" className="px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg">Trending</a>
//                 <a href="#" className="px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg">New Releases</a>
//                 <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium">
//                   Upload Resource
//                 </button>
//               </nav>
//             </div>
//           )}
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center max-w-3xl mx-auto">
//             <h2 className="text-4xl md:text-5xl font-bold mb-4">
//               Download Premium Digital Products
//               <span className="block text-yellow-300 mt-2">100% Free</span>
//             </h2>
//             <p className="text-xl text-purple-100 mb-8">
//               450+ High-Quality Templates, Graphics, eBooks & More
//             </p>

//             {/* Search Bar */}
//             <div className="relative max-w-2xl mx-auto">
//               <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search templates, graphics, ebooks..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 text-lg shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-300"
//               />
//             </div>

//             {/* Stats */}
//             <div className="grid grid-cols-3 gap-8 mt-12 max-w-2xl mx-auto">
//               <div>
//                 <div className="text-3xl font-bold">450+</div>
//                 <div className="text-purple-200 text-sm">Free Products</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold">125K+</div>
//                 <div className="text-purple-200 text-sm">Downloads</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold">4.8★</div>
//                 <div className="text-purple-200 text-sm">Avg Rating</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Categories Section */}
//       <section className="py-12 bg-white/50 backdrop-blur">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-2xl font-bold text-gray-900">Browse Categories</h3>
//             <div className="flex items-center space-x-2">
//               <button 
//                 onClick={() => setViewMode('grid')}
//                 className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}
//               >
//                 <Grid className="h-5 w-5" />
//               </button>
//               <button 
//                 onClick={() => setViewMode('list')}
//                 className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600'}`}
//               >
//                 <List className="h-5 w-5" />
//               </button>
//             </div>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
//             {categories.map((category) => (
//               <button
//                 key={category.id}
//                 onClick={() => setSelectedCategory(category.id)}
//                 className={`p-4 rounded-xl text-center transition transform hover:scale-105 ${
//                   selectedCategory === category.id
//                     ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
//                     : 'bg-white text-gray-700 hover:shadow-md'
//                 }`}
//               >
//                 <div className="text-3xl mb-2">{category.icon}</div>
//                 <div className="font-semibold text-sm mb-1">{category.name}</div>
//                 <div className={`text-xs ${selectedCategory === category.id ? 'text-purple-100' : 'text-gray-500'}`}>
//                   {category.count} items
//                 </div>
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Filter & Sort Bar */}
//       <section className="py-6 bg-white border-b">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//             <div className="flex items-center space-x-2">
//               <Filter className="h-5 w-5 text-gray-500" />
//               <span className="text-gray-700 font-medium">
//                 Showing {sortedProducts.length} results
//               </span>
//             </div>
            
//             <div className="flex items-center space-x-4">
//               <div className="flex items-center space-x-2">
//                 <span className="text-sm text-gray-600">Sort by:</span>
//                 <select 
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                   className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
//                 >
//                   <option value="popular">Most Popular</option>
//                   <option value="recent">Most Recent</option>
//                   <option value="rating">Highest Rated</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Products Grid */}
//       <section className="py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}>
//             {sortedProducts.map((product) => (
//               <div
//                 key={product.id}
//                 className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:scale-105"
//               >
//                 <div className="relative overflow-hidden">
//                   <img
//                     src={product.image}
//                     alt={product.title}
//                     className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
//                   />
//                   <div className="absolute top-3 right-3 flex space-x-2">
//                     <button className="p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white transition">
//                       <Heart className="h-4 w-4 text-red-500" />
//                     </button>
//                     <button className="p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white transition">
//                       <Share2 className="h-4 w-4 text-blue-500" />
//                     </button>
//                   </div>
//                   <div className="absolute bottom-3 left-3 px-3 py-1 bg-purple-600 text-white text-xs font-semibold rounded-full">
//                     FREE
//                   </div>
//                 </div>

//                 <div className="p-5">
//                   <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-600 transition">
//                     {product.title}
//                   </h3>

//                   <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
//                     <div className="flex items-center space-x-1">
//                       <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
//                       <span className="font-semibold">{product.rating}</span>
//                     </div>
//                     <div className="flex items-center space-x-1">
//                       <Download className="h-4 w-4" />
//                       <span>{product.downloads.toLocaleString()}</span>
//                     </div>
//                     <div className="flex items-center space-x-1">
//                       <Eye className="h-4 w-4" />
//                       <span>{(product.views / 1000).toFixed(1)}K</span>
//                     </div>
//                   </div>

//                   <div className="flex items-center justify-between mb-4">
//                     <div className="flex items-center space-x-1 text-xs text-gray-500">
//                       <Clock className="h-3 w-3" />
//                       <span>{product.uploadDate}</span>
//                     </div>
//                     <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded">
//                       {categories.find(c => c.id === product.category)?.name}
//                     </span>
//                   </div>

//                   <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition transform hover:scale-105 flex items-center justify-center space-x-2">
//                     <Download className="h-5 w-5" />
//                     <span>Download Free</span>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Load More */}
//           <div className="text-center mt-12">
//             <button className="px-8 py-3 bg-white border-2 border-purple-600 text-purple-600 rounded-xl font-semibold hover:bg-purple-600 hover:text-white transition">
//               Load More Products
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
//         <div className="max-w-4xl mx-auto px-4 text-center">
//           <TrendingUp className="h-16 w-16 mx-auto mb-6" />
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//             Want to Upload Your Products?
//           </h2>
//           <p className="text-xl text-purple-100 mb-8">
//             Share your creations with thousands of users and grow your brand
//           </p>
//           <button className="px-8 py-4 bg-white text-purple-600 rounded-xl font-bold text-lg hover:shadow-2xl transition transform hover:scale-105">
//             Start Uploading Now
//           </button>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//             <div>
//               <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
//                 FreebieCentral
//               </h3>
//               <p className="text-gray-400 text-sm">
//                 Download premium digital products absolutely free. Quality resources for everyone.
//               </p>
//             </div>
//             <div>
//               <h4 className="font-semibold mb-4">Categories</h4>
//               <ul className="space-y-2 text-gray-400 text-sm">
//                 <li><a href="#" className="hover:text-white transition">Resume Templates</a></li>
//                 <li><a href="#" className="hover:text-white transition">PowerPoint</a></li>
//                 <li><a href="#" className="hover:text-white transition">Excel Templates</a></li>
//                 <li><a href="#" className="hover:text-white transition">Graphics</a></li>
//               </ul>
//             </div>
//             <div>
//               <h4 className="font-semibold mb-4">Company</h4>
//               <ul className="space-y-2 text-gray-400 text-sm">
//                 <li><a href="#" className="hover:text-white transition">About Us</a></li>
//                 <li><a href="#" className="hover:text-white transition">Contact</a></li>
//                 <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
//                 <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
//               </ul>
//             </div>
//             <div>
//               <h4 className="font-semibold mb-4">Newsletter</h4>
//               <p className="text-gray-400 text-sm mb-3">Get weekly free resources</p>
//               <div className="flex">
//                 <input
//                   type="email"
//                   placeholder="Your email"
//                   className="flex-1 px-3 py-2 rounded-l-lg text-gray-900 focus:outline-none"
//                 />
//                 <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-r-lg transition">
//                   Subscribe
//                 </button>
//               </div>
//             </div>
//           </div>
//           <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
//             © 2024 FreebieCentral. All rights reserved. Made with ❤️ for creators.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default FreeDigitalProductsWebsite;
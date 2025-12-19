"use client";

import { useState } from "react";
import { Download, Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { title: "Resume Templates", count: 85, icon: "📄" },
    { title: "PowerPoint", count: 120, icon: "📊" },
    { title: "Social Media", count: 95, icon: "📱" },
    { title: "Excel Templates", count: 60, icon: "📈" },
    { title: "Free eBooks", count: 45, icon: "📘" },
    { title: "Graphics & Icons", count: 45, icon: "🎨" },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-xl">
              <Download className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                FreebieCentral
              </h1>
              <p className="text-xs text-gray-500">Download Premium Resources</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 font-medium text-gray-700">

            <Link href="/" className="hover:text-purple-600 transition">
              Home
            </Link>

            {/* Categories Mega Menu */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-purple-600">
                Categories <ChevronDown size={16} />
              </button>

              <div className="absolute left-0 top-10 w-[620px] bg-white rounded-2xl shadow-xl p-6
                              opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <h3 className="font-semibold mb-4 text-gray-800">
                  Browse Categories
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {categories.map((cat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 cursor-pointer"
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <div>
                        <p className="font-medium">{cat.title}</p>
                        <p className="text-sm text-gray-500">
                          {cat.count} items
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trending Page Link (NO DROPDOWN) */}
            <Link
              href="/trending"
              className="hover:text-purple-600 transition"
            >
              Trending
            </Link>

            {/* New Releases Page Link (NO DROPDOWN) */}
            <Link
              href="/new-releases"
              className="hover:text-purple-600 transition"
            >
              New Releases
            </Link>

          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <button className="px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg font-medium transition">
              Sign In
            </button>
            <button className="px-5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition transform hover:scale-105">
              Upload
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-3">
              <Link href="/" className="px-4 py-2 hover:bg-purple-50 rounded-lg">
                Home
              </Link>
              <Link href="/categories" className="px-4 py-2 hover:bg-purple-50 rounded-lg">
                Categories
              </Link>
              <Link href="/trending" className="px-4 py-2 hover:bg-purple-50 rounded-lg">
                Trending
              </Link>
              <Link href="/new-releases" className="px-4 py-2 hover:bg-purple-50 rounded-lg">
                New Releases
              </Link>

              <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg">
                Upload Resource
              </button>
            </nav>
          </div>
        )}

      </div>
    </header>
  );
}

































// "use client";

// import { useState } from "react";
// import { Download, Menu, X, ChevronDown, Flame, Sparkles } from "lucide-react";

// export default function Navbar() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const categories = [
//     { title: "Resume Templates", count: 85, icon: "📄" },
//     { title: "PowerPoint", count: 120, icon: "📊" },
//     { title: "Social Media", count: 95, icon: "📱" },
//     { title: "Excel Templates", count: 60, icon: "📈" },
//     { title: "Free eBooks", count: 45, icon: "📘" },
//     { title: "Graphics & Icons", count: 45, icon: "🎨" },
//   ];

//   const trending = [
//     "Instagram Templates",
//     "AI Icons Pack",
//     "Business PowerPoint",
//     "Excel Budget Planner",
//     "Marketing eBooks",
//   ];

//   const newReleases = [
//     "Resume Template 2024",
//     "Modern Pitch Deck",
//     "Social Media Kit",
//     "Finance Excel Sheet",
//     "Startup Branding Pack",
//   ];

//   return (
//     <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-purple-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <div className="flex items-center space-x-3">
//             <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-xl">
//               <Download className="h-6 w-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
//                 FreebieCentral
//               </h1>
//               <p className="text-xs text-gray-500">Download Premium Resources</p>
//             </div>
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center space-x-8 font-medium text-gray-700">

//             <a href="#" className="hover:text-purple-600 transition">
//               Home
//             </a>

//             {/* Categories Mega Menu */}
//             <div className="relative group">
//               <button className="flex items-center gap-1 hover:text-purple-600">
//                 Categories <ChevronDown size={16} />
//               </button>

//               <div className="absolute left-0 top-10 w-[620px] bg-white rounded-2xl shadow-xl p-6
//                               opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
//                 <h3 className="font-semibold mb-4 text-gray-800">
//                   Browse Categories
//                 </h3>

//                 <div className="grid grid-cols-3 gap-4">
//                   {categories.map((cat, i) => (
//                     <div
//                       key={i}
//                       className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 cursor-pointer"
//                     >
//                       <span className="text-2xl">{cat.icon}</span>
//                       <div>
//                         <p className="font-medium">{cat.title}</p>
//                         <p className="text-sm text-gray-500">
//                           {cat.count} items
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Trending */}
//             <div className="relative group">
//               <button className="flex items-center gap-1 hover:text-purple-600">
//                 Trending <ChevronDown size={16} />
//               </button>

//               <div className="absolute left-0 top-10 w-64 bg-white rounded-xl shadow-xl p-4
//                               opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
//                 {trending.map((item, i) => (
//                   <div
//                     key={i}
//                     className="flex items-center gap-2 p-2 rounded-lg hover:bg-purple-50 cursor-pointer"
//                   >
//                     <Flame size={16} className="text-orange-500" />
//                     {item}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* New Releases */}
//             <div className="relative group">
//               <button className="flex items-center gap-1 hover:text-purple-600">
//                 New Releases <ChevronDown size={16} />
//               </button>

//               <div className="absolute left-0 top-10 w-64 bg-white rounded-xl shadow-xl p-4
//                               opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
//                 {newReleases.map((item, i) => (
//                   <div
//                     key={i}
//                     className="flex items-center gap-2 p-2 rounded-lg hover:bg-purple-50 cursor-pointer"
//                   >
//                     <Sparkles size={16} className="text-purple-600" />
//                     {item}
//                   </div>
//                 ))}
//               </div>
//             </div>

//           </nav>

//           {/* Actions */}
//           <div className="hidden md:flex items-center space-x-3">
//             <button className="px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg font-medium transition">
//               Sign In
//             </button>
//             <button className="px-5 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition transform hover:scale-105">
//               Upload
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden p-2 rounded-lg hover:bg-gray-100"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           >
//             {mobileMenuOpen ? <X /> : <Menu />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden py-4 border-t">
//             <nav className="flex flex-col space-y-3">
//               <a className="px-4 py-2 hover:bg-purple-50 rounded-lg">Home</a>
//               <a className="px-4 py-2 hover:bg-purple-50 rounded-lg">Categories</a>
//               <a className="px-4 py-2 hover:bg-purple-50 rounded-lg">Trending</a>
//               <a className="px-4 py-2 hover:bg-purple-50 rounded-lg">New Releases</a>
//               <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg">
//                 Upload Resource
//               </button>
//             </nav>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }

// // File: app/components/SearchComponent.tsx

// 'use client';
// import { useState } from 'react';

// export default function SearchComponent() {
//   const [query, setQuery] = useState('');
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // User types karta hai
//   const handleSearch = async () => {
//     if (!query.trim()) return;
    
//     setLoading(true); // Show loading spinner
    
//     try {
//       // ════════════════════════════════════════════════
//       // YAHAN API CALL HOTI HAI! 🔥
//       // ════════════════════════════════════════════════
//       const response = await fetch('/api/search', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ 
//           query: query  // "30000 mein gaming laptop"
//         })
//       });

//       const data = await response.json();
      
//       console.log('✅ API Response:', data);
//       // data = {
//       //   intent: {...},
//       //   products: [...],
//       //   recommendation: "..."
//       // }
      
//       setProducts(data.products); // Products display honge
      
//     } catch (error) {
//       console.error('❌ Error:', error);
//       alert('Search failed! Try again');
//     } finally {
//       setLoading(false); // Hide loading
//     }
//   };

//   return (
//     <div>
//       {/* Search Input */}
//       <input
//         type="text"
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         onKeyPress={(e) => {
//           if (e.key === 'Enter') handleSearch();
//         }}
//         placeholder="Rs 30000 mein gaming laptop"
//         className="w-full p-4 text-lg rounded-xl border-2"
//       />
      
//       {/* Search Button */}
//       <button 
//         onClick={handleSearch}
//         disabled={loading}
//         className="px-6 py-3 bg-indigo-600 text-white rounded-xl"
//       >
//         {loading ? 'Searching...' : 'Search'}
//       </button>

//       {/* Results Display */}
//       {products.length > 0 && (
//         <div className="grid grid-cols-3 gap-6 mt-8">
//           {products.map(product => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


// // ┌─────────────────────────────────────────────────┐
// // │      STEP 2: REQUEST BACKEND PE PAHUNCHTI HAI   │
// // └─────────────────────────────────────────────────┘
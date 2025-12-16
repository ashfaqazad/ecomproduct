export async function POST(req) {
  const body = await req.json();

  const {
    aiQuery, // combined string (future AI ke liye)
    raw: { searchQuery = "", budget = "", category = "", description = "" } = {},
  } = body;

  // 🔹 Dummy product database
  const PRODUCTS = [
    {
      id: 1,
      name: "Realme Buds T300",
      price: 8999,
      displayPrice: "Rs 8,999",
      category: "Earbuds",
      rating: 4.4,
      reviews: 672,
      image:
        "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
      affiliate: "Daraz",
    },
    {
      id: 2,
      name: "Samsung Galaxy A15",
      price: 28999,
      displayPrice: "Rs 28,999",
      category: "Smartphones",
      rating: 4.6,
      reviews: 1240,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      affiliate: "Amazon",
    },
    {
      id: 3,
      name: "HP Victus Gaming Laptop",
      price: 182000,
      displayPrice: "Rs 182,000",
      category: "Laptops",
      rating: 4.8,
      reviews: 834,
      image:
        "https://images.unsplash.com/photo-1587202372775-e229f172b9a4?w=400",
      affiliate: "Amazon",
    },
    {
      id: 4,
      name: "Noise Smart Watch Pro",
      price: 12999,
      displayPrice: "Rs 12,999",
      category: "Smart Watches",
      rating: 4.3,
      reviews: 412,
      image:
        "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400",
      affiliate: "Flipkart",
    },
  ];

  // 🔍 Filtering logic
  let results = PRODUCTS;

  // Search by text
  // if (searchQuery) {
  //   results = results.filter((p) =>
  //     p.name.toLowerCase().includes(searchQuery.toLowerCase())
  //   );
  // }

  if (typeof searchQuery === "string" && searchQuery.trim() !== "") {
  const q = searchQuery.toLowerCase();

  results = results.filter(
    (p) =>
      typeof p.name === "string" &&
      p.name.toLowerCase().includes(q)
  );
}


  // Filter by category
  if (category) {
    results = results.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Filter by budget
  if (budget) {
    results = results.filter((p) => p.price <= Number(budget));
  }

  // Fallback: agar kuch match na mile
  if (results.length === 0) {
    results = PRODUCTS.slice(0, 3); // show popular items
  }

  // ⏱ Simulate AI / network delay
  await new Promise((r) => setTimeout(r, 800));

  return Response.json({
    queryUsed: aiQuery || searchQuery,
    products: results,
  });
}
































// export async function POST(req) {
//   const { query } = await req.json();

//   // Dummy AI-style data
//   const products = [
//     {
//       id: 1,
//       name: "Redmi Note 13 Pro",
//       price: "Rs. 58,000",
//       originalPrice: "Rs. 65,000",
//       rating: 4.6,
//       reviews: 1289,
//       image: "https://images.unsplash.com/photo-1609943248891-3173cb0c2e9d?w=400",
//       affiliate: "Daraz",
//       category: "Smartphones"
//     },
//     {
//       id: 2,
//       name: "HP Victus Gaming Laptop",
//       price: "Rs. 182,000",
//       originalPrice: "Rs. 195,000",
//       rating: 4.8,
//       reviews: 834,
//       image: "https://images.unsplash.com/photo-1587202372775-e229f172b9a4?w=400",
//       affiliate: "Amazon",
//       category: "Laptops"
//     },
//     {
//       id: 3,
//       name: "Realme Buds T300",
//       price: "Rs. 8,999",
//       originalPrice: "Rs. 10,500",
//       rating: 4.4,
//       reviews: 672,
//       image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
//       affiliate: "Daraz",
//       category: "Audio"
//     },
//   ];

//   // Filter (simulate search)
//   const filtered = products.filter((p) =>
//     p.name.toLowerCase().includes(query.toLowerCase())
//   );

//   return Response.json({ products: filtered.length ? filtered : products });
// }

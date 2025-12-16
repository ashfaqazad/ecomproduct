export async function POST(req) {
  const { query } = await req.json();

  // Dummy AI-style data
  const products = [
    {
      id: 1,
      name: "Redmi Note 13 Pro",
      price: "Rs. 58,000",
      originalPrice: "Rs. 65,000",
      rating: 4.6,
      reviews: 1289,
      image: "https://images.unsplash.com/photo-1609943248891-3173cb0c2e9d?w=400",
      affiliate: "Daraz",
      category: "Smartphones"
    },
    {
      id: 2,
      name: "HP Victus Gaming Laptop",
      price: "Rs. 182,000",
      originalPrice: "Rs. 195,000",
      rating: 4.8,
      reviews: 834,
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9a4?w=400",
      affiliate: "Amazon",
      category: "Laptops"
    },
    {
      id: 3,
      name: "Realme Buds T300",
      price: "Rs. 8,999",
      originalPrice: "Rs. 10,500",
      rating: 4.4,
      reviews: 672,
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
      affiliate: "Daraz",
      category: "Audio"
    },
  ];

  // Filter (simulate search)
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return Response.json({ products: filtered.length ? filtered : products });
}

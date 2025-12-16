export async function GET() {
  const categories = [
    {
      id: 1,
      name: "Smartphones",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    },
    {
      id: 2,
      name: "Laptops",
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9a4?w=400",
    },
    {
      id: 3,
      name: "Accessories",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    },
    {
      id: 4,
      name: "Smart Watches",
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400",
    },
  ];

  return Response.json({ categories });
}

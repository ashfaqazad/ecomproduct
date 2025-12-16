export async function GET() {
  const products = [
    {
      id: 1,
      name: "Samsung Galaxy S24 Ultra",
      price: "Rs. 129,999",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    },
    {
      id: 2,
      name: "HP Victus Gaming Laptop",
      price: "Rs. 182,000",
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9a4?w=400",
    },
    {
      id: 3,
      name: "Realme Buds T300",
      price: "Rs. 8,999",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
    },
  ];

  return Response.json({ products });
}

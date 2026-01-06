export const products = [
  {
    id: 1,
    name: "Velvet Matte Lipstick",
    price: 32,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
    category: "Makeup",
    description: "A rich, long-lasting matte lipstick that keeps your lips hydrated and colorful all day long.",
    rating: 4.8,
    reviewCount: 156
  },
  {
    id: 2,
    name: "Hydrating Face Serum",
    price: 85,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
    category: "Skincare",
    description: "Deeply hydrate and rejuvenate your skin with our signature serum infused with hyaluronic acid.",
    rating: 4.9,
    reviewCount: 243
  },
  {
    id: 3,
    name: "Rose Gold Palette",
    price: 55,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80",
    category: "Makeup",
    description: "Twelve highly pigmented shades ranging from soft pinks to deep burgundies for the perfect look.",
    rating: 4.7,
    reviewCount: 189
  },
  {
    id: 4,
    name: "Botanical Cleanser",
    price: 42,
    image: "https://images.unsplash.com/photo-1556228720-1957be83f315?w=800&q=80",
    category: "Skincare",
    description: "Gently remove impurities without stripping your skin's natural oils. Perfect for sensitive skin.",
    rating: 4.6,
    reviewCount: 134
  },
  {
    id: 5,
    name: "Luminous Foundation",
    price: 48,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=800&q=80",
    category: "Makeup",
    description: "Achieve a flawless, dewy finish with our lightweight, buildable coverage foundation.",
    rating: 4.5,
    reviewCount: 201
  },
  {
    id: 6,
    name: "Night Repair Cream",
    price: 95,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
    category: "Skincare",
    description: "Wake up to visibly smoother and brighter skin with our advanced night repair formula.",
    rating: 4.9,
    reviewCount: 312
  },
  {
    id: 7,
    name: "Argan Oil Hair Serum",
    price: 38,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
    category: "Hair Care",
    description: "Nourish and protect your hair with pure Moroccan argan oil. Adds shine and reduces frizz.",
    rating: 4.7,
    reviewCount: 167
  },
  {
    id: 8,
    name: "Volumizing Shampoo",
    price: 28,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=800&q=80",
    category: "Hair Care",
    description: "Boost volume and thickness with our lightweight, sulfate-free volumizing shampoo.",
    rating: 4.4,
    reviewCount: 98
  },
  {
    id: 9,
    name: "Deep Conditioning Mask",
    price: 45,
    image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&q=80",
    category: "Hair Care",
    description: "Intensive treatment mask that repairs damaged hair and restores natural moisture balance.",
    rating: 4.8,
    reviewCount: 145
  },
  {
    id: 10,
    name: "Keratin Hair Treatment",
    price: 68,
    image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800&q=80",
    category: "Hair Care",
    description: "Professional-grade keratin treatment for smooth, frizz-free hair that lasts for weeks.",
    rating: 4.6,
    reviewCount: 87
  },
  {
    id: 11,
    name: "Scalp Revitalizing Tonic",
    price: 52,
    image: "https://images.unsplash.com/photo-1629198726529-c4eea9d0c7f1?w=800&q=80",
    category: "Hair Care",
    description: "Stimulate hair growth and improve scalp health with our botanical-infused tonic.",
    rating: 4.5,
    reviewCount: 76
  },
  {
    id: 12,
    name: "Heat Protection Spray",
    price: 24,
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
    category: "Hair Care",
    description: "Shield your hair from heat damage while styling. Lightweight formula with UV protection.",
    rating: 4.3,
    reviewCount: 112
  }
];

// Sample reviews data
export const productReviews = {
  1: [
    { id: 1, author: "Sarah M.", rating: 5, date: "2024-11-15", text: "Absolutely love this lipstick! The color is perfect and it lasts all day without drying my lips.", verified: true },
    { id: 2, author: "Emily R.", rating: 5, date: "2024-11-10", text: "Best matte lipstick I've ever used. Highly pigmented and comfortable to wear.", verified: true },
    { id: 3, author: "Jessica L.", rating: 4, date: "2024-11-05", text: "Great product! Only wish it came in more shades.", verified: false }
  ],
  2: [
    { id: 1, author: "Michael T.", rating: 5, date: "2024-11-20", text: "This serum has transformed my skin! Visible results in just 2 weeks.", verified: true },
    { id: 2, author: "Lisa K.", rating: 5, date: "2024-11-12", text: "My skin feels so hydrated and plump. Worth every penny!", verified: true },
    { id: 3, author: "Anna P.", rating: 4, date: "2024-11-08", text: "Good serum, but a bit pricey. Results are good though.", verified: true }
  ],
  3: [
    { id: 1, author: "Rachel W.", rating: 5, date: "2024-11-18", text: "The colors are stunning! Perfect for both day and night looks.", verified: true },
    { id: 2, author: "Sophie B.", rating: 4, date: "2024-11-14", text: "Beautiful palette, but some shades have more fallout than others.", verified: true }
  ]
};

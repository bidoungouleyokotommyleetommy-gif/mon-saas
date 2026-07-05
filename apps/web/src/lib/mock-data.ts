export const listings = [
  {
    id: "marrakech-villa",
    title: "Villa Majorelle avec piscine",
    city: "Marrakech",
    price: 1800,
    guests: 8,
    bedrooms: 4,
    rating: 4.9,
    agency: "Atlas Keys",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    amenities: ["Piscine", "Wi-Fi", "Parking", "Climatisation"],
    lat: 31.6295,
    lng: -7.9811
  },
  {
    id: "taghazout-house",
    title: "Maison ocean avec terrasse",
    city: "Taghazout",
    price: 1250,
    guests: 6,
    bedrooms: 3,
    rating: 4.8,
    agency: "Coastline Immo",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=85",
    amenities: ["Vue mer", "Cuisine", "Wi-Fi", "Surf room"],
    lat: 30.5426,
    lng: -9.7112
  },
  {
    id: "casablanca-loft",
    title: "Loft premium pres d'Anfa",
    city: "Casablanca",
    price: 980,
    guests: 3,
    bedrooms: 1,
    rating: 4.7,
    agency: "Casa Prime",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85",
    amenities: ["Conciergerie", "Garage", "Wi-Fi", "Workspace"],
    lat: 33.5731,
    lng: -7.5898
  }
];

export const bookings = [
  { id: "BK-2401", guest: "Nadia El Fassi", listing: "Villa Majorelle", status: "A accepter", total: 5400, commission: 540 },
  { id: "BK-2402", guest: "Karim Ait", listing: "Maison ocean", status: "Payee", total: 2500, commission: 250 },
  { id: "BK-2403", guest: "Sofia Martin", listing: "Loft premium", status: "Terminee", total: 1960, commission: 196 }
];

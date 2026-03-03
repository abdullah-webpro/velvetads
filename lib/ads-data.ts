export interface Ad {
  id: string;
  title: string;
  age: number;
  location: string;
  city: string;
  state: string;
  country: string;
  category: string;
  tags: string[];
  isVip: boolean;
  isVerified: boolean;
  isOnline: boolean;
  price: string;
  priceUnit: string;
  description: string;
  postedDate: string;
  views: number;
  phone?: string;
  gradient: string;
  image?: string;
}

export const MOCK_ADS: Ad[] = [
  { id: "1", title: "Sophia — Elite Companion", age: 24, location: "New York, NY, USA", city: "New York City", state: "New York", country: "United States", category: "Women", tags: ["GFE", "Dinner Dates", "Travel"], isVip: true, isVerified: true, isOnline: true, price: "400", priceUnit: "hr", description: "Elite companion for upscale events and private encounters. Well-traveled and sophisticated.", postedDate: "2026-01-15", views: 1284, phone: "+1 212 555 0101", gradient: "from-rose-950 via-rose-900 to-pink-950", image: "https://media-v2.tryst.a4cdn.org/profiles/e02fc2db-7490-404e-af83-56520be4c7ef/photos/be2fe271-a132-4f7b-94cb-c3ed4c0626ec/thumb.avif" },
  { id: "2", title: "Luna — VIP Escort NYC", age: 22, location: "Manhattan, NY, USA", city: "New York City", state: "New York", country: "United States", category: "Women", tags: ["Massage", "BDSM", "Overnight"], isVip: true, isVerified: true, isOnline: false, price: "300", priceUnit: "hr", description: "Premium VIP escort in Manhattan. Discretion guaranteed.", postedDate: "2026-01-20", views: 892, phone: "+1 646 555 0202", gradient: "from-violet-950 via-purple-900 to-indigo-950", image: "https://media-v2.tryst.a4cdn.org/profiles/b0cce86f-4bfa-41b6-8b99-b8afb08ae4ad/photos/7815ef61-f8cc-475c-92b2-9fcf965a7566/thumb.avif" },
  { id: "3", title: "Alex — Premium Male Model", age: 28, location: "Miami, FL, USA", city: "Miami", state: "Florida", country: "United States", category: "Men", tags: ["GFE", "Travel", "Couples"], isVip: false, isVerified: true, isOnline: true, price: "350", priceUnit: "hr", description: "Athletic male companion available for travel and social events.", postedDate: "2026-01-18", views: 743, phone: "+1 305 555 0303", gradient: "from-sky-950 via-blue-900 to-cyan-950", image: "https://media-v2.tryst.a4cdn.org/profiles/093ed85b-0ae5-4df8-b6ae-4a9928dd9eca/photos/98c224ac-30a5-44af-a8e2-9ec4f91e32b4/thumb.avif" },
  { id: "4", title: "Venus — Sensual Companion", age: 26, location: "Los Angeles, CA, USA", city: "Los Angeles", state: "California", country: "United States", category: "Women", tags: ["GFE", "Dinner", "Outcall"], isVip: false, isVerified: true, isOnline: true, price: "250", priceUnit: "hr", description: "Sensual companion in LA. Available for dinner dates and private meetings.", postedDate: "2026-01-22", views: 612, phone: "+1 323 555 0404", gradient: "from-amber-950 via-orange-900 to-yellow-950", image: "https://media-v2.tryst.a4cdn.org/profiles/c513b773-8e59-47d1-a0cd-e04efad4d469/photos/9cd77812-fc20-4d1f-a504-2d8bb1bfe41b/thumb.avif" },
  { id: "5", title: "Riley — Tantric Massage", age: 30, location: "Las Vegas, NV, USA", city: "Las Vegas", state: "Nevada", country: "United States", category: "Massage", tags: ["Tantric", "Sensual", "Relaxing"], isVip: false, isVerified: true, isOnline: false, price: "200", priceUnit: "session", description: "Professional tantric massage therapist. 5+ years experience.", postedDate: "2026-01-25", views: 534, phone: "+1 702 555 0505", gradient: "from-teal-950 via-emerald-900 to-green-950", image: "https://media-v2.tryst.a4cdn.org/profiles/bc4872c4-d758-4a51-b553-04f5f11bab36/photos/b8dc5278-a788-4ed2-b028-128f346de878/thumb.avif" },
  { id: "6", title: "Mia — London Elite", age: 23, location: "Mayfair, London, UK", city: "London", state: "England", country: "United Kingdom", category: "Women", tags: ["GFE", "Travel", "VIP"], isVip: true, isVerified: true, isOnline: true, price: "450", priceUnit: "hr", description: "High-class London companion. Educated, elegant, and discreet.", postedDate: "2026-01-10", views: 1102, phone: "+44 20 7946 0606", gradient: "from-rose-950 via-pink-900 to-fuchsia-950", image: "https://media-v2.tryst.a4cdn.org/profiles/0e5fa71b-6d5c-4b07-b475-84bf8f1c6517/photos/972d270d-3963-47c5-9474-5018e4e658e7/thumb.avif" },
  { id: "7", title: "Jordan — Trans Companion", age: 25, location: "San Francisco, CA, USA", city: "San Francisco", state: "California", country: "United States", category: "Trans", tags: ["GFE", "Fetish", "Role Play"], isVip: false, isVerified: true, isOnline: true, price: "300", priceUnit: "hr", description: "Stunning trans companion in SF. Open-minded and adventurous.", postedDate: "2026-01-28", views: 445, phone: "+1 415 555 0707", gradient: "from-purple-950 via-violet-900 to-pink-950", image: "https://media-v2.tryst.a4cdn.org/profiles/428f9f7c-3356-4873-a21d-f3338c42fc1c/photos/69e75882-6fca-4d61-a5a3-169ff9d3ac60/thumb.avif" },
  { id: "8", title: "Ariel — Webcam Performer", age: 21, location: "Online", city: "Online", state: "Online", country: "United States", category: "Webcam", tags: ["Live Cam", "Private Shows", "Custom"], isVip: false, isVerified: false, isOnline: true, price: "80", priceUnit: "hr", description: "Professional webcam performer. Custom content available.", postedDate: "2026-01-30", views: 388, phone: "+1 212 555 0808", gradient: "from-indigo-950 via-blue-900 to-sky-950", image: "https://media-v2.tryst.a4cdn.org/profiles/ff69e9f1-5f8d-4125-b2ed-28f7a9a4773e/photos/6781ecc7-54b0-4f12-9968-b835c68e4b65/thumb.avif" },
  { id: "9", title: "Isabella — Barcelona Beauty", age: 27, location: "Barcelona, Catalonia, Spain", city: "Barcelona", state: "Catalonia", country: "Spain", category: "Women", tags: ["GFE", "Dinner Dates", "Overnight"], isVip: true, isVerified: true, isOnline: false, price: "350", priceUnit: "hr", description: "Elegant Spanish beauty available for upscale entertainment in Barcelona.", postedDate: "2026-01-05", views: 967, phone: "+34 93 555 0909", gradient: "from-red-950 via-rose-900 to-orange-950", image: "https://media-v2.tryst.a4cdn.org/profiles/018d1280-d7be-420d-bcae-9b7d447a323d/photos/4c02fdda-8c53-4448-a66a-254698a85f2d/thumb.avif" },
  { id: "10", title: "Cleo — Dubai Luxury", age: 29, location: "Dubai Marina, Dubai, UAE", city: "Dubai Marina", state: "Dubai", country: "United Arab Emirates", category: "Women", tags: ["VIP", "Travel", "Dinner"], isVip: true, isVerified: true, isOnline: true, price: "600", priceUnit: "hr", description: "Luxury companion in Dubai. Available for business events and private encounters.", postedDate: "2026-01-08", views: 1456, phone: "+971 50 555 1010", gradient: "from-yellow-950 via-amber-900 to-orange-950", image: "https://media-v2.tryst.a4cdn.org/profiles/c5594c92-fe22-4554-bac9-5207a049ba59/photos/1811e1de-5e2e-475d-9923-96e8e6fbbf1c/thumb.avif" },
  { id: "11", title: "Yuki — Tokyo Companion", age: 24, location: "Shinjuku, Tokyo, Japan", city: "Tokyo", state: "Tokyo", country: "Japan", category: "Women", tags: ["GFE", "Dinner", "Incall"], isVip: false, isVerified: true, isOnline: true, price: "280", priceUnit: "hr", description: "Charming Japanese companion in Tokyo's entertainment district.", postedDate: "2026-01-26", views: 723, phone: "+81 3 5555 1111", gradient: "from-pink-950 via-rose-900 to-red-950", image: "https://media-v2.tryst.a4cdn.org/profiles/cf9a2757-c5ac-4de0-966d-a655cfa8b61a/photos/29868229-ae9e-4302-ae11-b32c45a7e9d4/thumb.avif" },
  { id: "12", title: "Marco — Italian Stallion", age: 32, location: "Milan, Lombardy, Italy", city: "Milan", state: "Lombardy", country: "Italy", category: "Men", tags: ["GFE", "Dinner", "Travel"], isVip: false, isVerified: false, isOnline: false, price: "200", priceUnit: "hr", description: "Italian gentleman escort for dinners, events, and private meetings.", postedDate: "2026-01-24", views: 312, phone: "+39 02 555 1212", gradient: "from-green-950 via-emerald-900 to-teal-950", image: "https://media-v2.tryst.a4cdn.org/profiles/e8e16b61-a7f0-42d3-b352-8aee3d487db2/photos/ddcc021a-0d45-442b-8cf9-ef79ebd35abc/thumb.avif" },
  { id: "13", title: "Nadia — Paris Escort", age: 26, location: "Paris, Île-de-France, France", city: "Paris", state: "Île-de-France", country: "France", category: "Women", tags: ["GFE", "Dinner", "VIP"], isVip: true, isVerified: true, isOnline: false, price: "500", priceUnit: "hr", description: "Sophisticated Parisian companion. Fluent in French and English.", postedDate: "2026-01-12", views: 834, phone: "+33 1 5555 1313", gradient: "from-blue-950 via-indigo-900 to-violet-950", image: "https://media-v2.tryst.a4cdn.org/profiles/41808cee-0418-47be-b2f1-b4b903aaa49b/photos/61e92e29-478e-4ad3-98f1-c2d51473d918/thumb.avif" },
  { id: "14", title: "Sara — Amsterdam Delight", age: 23, location: "Amsterdam, North Holland, Netherlands", city: "Amsterdam", state: "North Holland", country: "Netherlands", category: "Women", tags: ["Fetish", "BDSM", "Role Play"], isVip: false, isVerified: true, isOnline: true, price: "180", priceUnit: "hr", description: "Open-minded Amsterdam companion. All fantasies welcome.", postedDate: "2026-01-29", views: 567, phone: "+31 20 555 1414", gradient: "from-orange-950 via-amber-900 to-yellow-950", image: "https://media-v2.tryst.a4cdn.org/profiles/a0b423fc-bee6-4c91-bb02-584f9bae3171/photos/c565e813-9800-46ff-a164-5fdcd23fd0df/thumb.avif" },
  { id: "15", title: "Mia Bangkok VIP", age: 25, location: "Bangkok, Thailand", city: "Bangkok", state: "Bangkok", country: "Thailand", category: "Women", tags: ["GFE", "Massage", "Overnight"], isVip: true, isVerified: true, isOnline: true, price: "150", priceUnit: "hr", description: "Premium Thai companion in Bangkok. Full services available.", postedDate: "2026-01-17", views: 1876, phone: "+66 2 555 1515", gradient: "from-fuchsia-950 via-pink-900 to-rose-950", image: "https://media-v2.tryst.a4cdn.org/profiles/0cc206e5-2485-4899-9fc4-2f29f0504cee/photos/1b870b57-1d06-4886-99ac-bd27ccaf9d09/thumb.avif" },
  { id: "16", title: "Carlos — Buenos Aires", age: 30, location: "Buenos Aires, Argentina", city: "Buenos Aires", state: "Buenos Aires", country: "Argentina", category: "Men", tags: ["GFE", "Salsa", "Dinner"], isVip: false, isVerified: false, isOnline: false, price: "120", priceUnit: "hr", description: "Latin lover in Buenos Aires. Tango, dinners, and more.", postedDate: "2026-01-31", views: 243, phone: "+54 11 555 1616", gradient: "from-cyan-950 via-sky-900 to-blue-950", image: "https://media-v2.tryst.a4cdn.org/profiles/c58c3e54-e246-4d58-a462-cbf0e6983a56/photos/1b8db942-32bc-4b1e-b5e9-f7450dbf60a5/thumb.avif" },
];

export const CATEGORIES = ["All", "Women", "Men", "Trans", "Couples", "Massage", "Fetish", "BDSM", "Webcam"];
export const SORT_OPTIONS = ["newest", "popular", "price_asc", "price_desc", "online"] as const;
export type SortOption = typeof SORT_OPTIONS[number];

export function filterAds(ads: Ad[], filters: {
  category: string;
  city: string;
  country: string;
  minAge: number;
  maxAge: number;
  minPrice: number;
  maxPrice: number;
  verifiedOnly: boolean;
  vipOnly: boolean;
  onlineOnly: boolean;
  withPhotos: boolean;
  sort: SortOption;
}): Ad[] {
  let result = [...ads];

  if (filters.category && filters.category !== "All") {
    result = result.filter((a) => a.category === filters.category);
  }
  if (filters.city) {
    result = result.filter((a) =>
      a.city.toLowerCase().includes(filters.city.toLowerCase()) ||
      a.location.toLowerCase().includes(filters.city.toLowerCase())
    );
  }
  if (filters.country) {
    result = result.filter((a) =>
      a.country.toLowerCase().includes(filters.country.toLowerCase())
    );
  }
  if (filters.minAge > 18) {
    result = result.filter((a) => a.age >= filters.minAge);
  }
  if (filters.maxAge < 99) {
    result = result.filter((a) => a.age <= filters.maxAge);
  }
  if (filters.minPrice > 0) {
    result = result.filter((a) => parseInt(a.price) >= filters.minPrice);
  }
  if (filters.maxPrice < 9999) {
    result = result.filter((a) => parseInt(a.price) <= filters.maxPrice);
  }
  if (filters.verifiedOnly) result = result.filter((a) => a.isVerified);
  if (filters.vipOnly) result = result.filter((a) => a.isVip);
  if (filters.onlineOnly) result = result.filter((a) => a.isOnline);

  switch (filters.sort) {
    case "newest":
      result.sort((a, b) => b.postedDate.localeCompare(a.postedDate));
      break;
    case "popular":
      result.sort((a, b) => b.views - a.views);
      break;
    case "price_asc":
      result.sort((a, b) => parseInt(a.price) - parseInt(b.price));
      break;
    case "price_desc":
      result.sort((a, b) => parseInt(b.price) - parseInt(a.price));
      break;
    case "online":
      result.sort((a, b) => (b.isOnline ? 1 : 0) - (a.isOnline ? 1 : 0));
      break;
  }

  return result;
}
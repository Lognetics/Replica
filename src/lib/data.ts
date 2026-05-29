// ---- Imagery (stable Unsplash CDN ids; SmartImage falls back to gradient on error) ----
const U = (id: string, w = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const IMG = {
  heroTryon: U("1490481651871-ab68de25d43d", 1000),
  fashion: [
    U("1539109136881-3be0616acf4b"),
    U("1496747611176-843222e1e57c"),
    U("1529139574466-a303027c1d8b"),
    U("1487412720507-e7ab37603c6f"),
    U("1483985988355-763728e1935b"),
    U("1469334031218-e382a71b716b"),
    U("1515886657613-9f3515b0c78f"),
    U("1539008835657-9e8e9680c956"),
    U("1483118714900-540cf339fd46"),
    U("1492707892479-7bc8d5a4ee93"),
    U("1485462537746-965f33f7f6a7"),
    U("1502716119720-b23a93e5fe1b"),
  ],
  avatars: [
    U("1500648767791-00dcc994a43e", 200),
    U("1494790108377-be9c29b29330", 200),
    U("1507003211169-0a1dd7228f2d", 200),
    U("1438761681033-6461ffad8d80", 200),
    U("1534528741775-53994a69daeb", 200),
    U("1506794778202-cad84cf45f1d", 200),
  ],
};

export const fashionImg = (i: number) => IMG.fashion[i % IMG.fashion.length];
export const avatarImg = (i: number) => IMG.avatars[i % IMG.avatars.length];

// ---- Landing: features & toolkit ----
export const FEATURES = [
  {
    icon: "Sparkles",
    title: "AI Virtual Try-On",
    desc: "Upload a photo and instantly see any garment draped on your realistic avatar.",
  },
  {
    icon: "Wand2",
    title: "Personal AI Stylist",
    desc: "Chat with an expert stylist that curates looks for any occasion, mood or budget.",
  },
  {
    icon: "Shirt",
    title: "Smart Wardrobe",
    desc: "Digitize your closet, auto-categorize pieces and get daily outfit suggestions.",
  },
  {
    icon: "Users",
    title: "Social Fashion",
    desc: "Follow creators, share AI looks and discover trends in a vibrant community.",
  },
  {
    icon: "ShoppingBag",
    title: "Shop Seamlessly",
    desc: "Buy the exact pieces from your generated looks with size prediction built in.",
  },
  {
    icon: "Scissors",
    title: "Custom Designers",
    desc: "Commission bespoke pieces and track every step from request to delivery.",
  },
];

export const TOOLKIT = [
  {
    title: "Style Simplified",
    desc: "Generate complete head-to-toe outfits from a single prompt in seconds.",
    img: 0,
  },
  {
    title: "Virtual Wardrobe",
    desc: "Your entire closet, organized by occasion, color, weather and mood.",
    img: 7,
  },
  {
    title: "Portfolio Builder",
    desc: "Designers showcase collections and sell directly to a global audience.",
    img: 5,
  },
];

export const TESTIMONIALS = [
  {
    name: "Amara O.",
    role: "Creative Director",
    quote:
      "Replica replaced three apps for me. The try-on is shockingly realistic and the stylist actually gets my taste.",
    avatar: 1,
  },
  {
    name: "Daniel K.",
    role: "Fashion Designer",
    quote:
      "I onboarded my label in an afternoon and made my first sale the same week. The dashboard is gorgeous.",
    avatar: 2,
  },
  {
    name: "Zara M.",
    role: "Content Creator",
    quote:
      "I plan every shoot in Replica now. Generating a lookbook for a campaign takes minutes, not days.",
    avatar: 4,
  },
];

// ---- Marketplace ----
export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number; // Naira
  oldPrice?: number;
  category: string;
  rating: number;
  img: number;
  colors: string[];
  location: string;
  badge: "Trending Designer" | "Top Seller" | "Community Favorite";
};

export const CATEGORIES = [
  "All",
  "Clothing",
  "Beauty Enhancements",
  "Fabrics",
  "Footwear & Shoes",
  "Hair Accessories",
  "Handbags & Luggage",
];

export const naira = (n: number) => `N ${n.toLocaleString()}`;

const LOC = "Lugbe, Abuja";
const badges = ["Trending Designer", "Top Seller", "Community Favorite"] as const;
const b = (i: number) => badges[i % 3];

export const PRODUCTS: Product[] = [
  { id: "p1", name: "2 Piece Crop Top And Pant", brand: "Tee Reb Couture", price: 13500, category: "Clothing", rating: 4.8, img: 0, colors: ["#F2D24E", "#7B86C9"], location: LOC, badge: "Trending Designer" },
  { id: "p2", name: "Simple Handbag", brand: "Tee Reb Couture", price: 13500, category: "Handbags & Luggage", rating: 4.6, img: 4, colors: ["#E2A615"], location: LOC, badge: "Top Seller" },
  { id: "p3", name: "Small Purse", brand: "Tee Reb Couture", price: 13500, category: "Handbags & Luggage", rating: 4.7, img: 7, colors: ["#E2A615", "#8FB4D8"], location: LOC, badge: "Trending Designer" },
  { id: "p4", name: "Black Leather Handbag", brand: "Tee Reb Couture", price: 13500, category: "Handbags & Luggage", rating: 4.9, img: 11, colors: ["#1A1A1A"], location: LOC, badge: "Trending Designer" },
  { id: "p5", name: "Leather Handbag", brand: "Tee Reb Couture", price: 13500, category: "Handbags & Luggage", rating: 4.8, img: 8, colors: ["#1F4F3F", "#1A1A1A"], location: LOC, badge: "Trending Designer" },
  { id: "p6", name: "Silk", brand: "Heritage Weaves", price: 13500, category: "Fabrics", rating: 4.5, img: 1, colors: ["#E8C8B0"], location: LOC, badge: "Top Seller" },
  { id: "p7", name: "Duchess", brand: "Heritage Weaves", price: 33500, category: "Fabrics", rating: 4.7, img: 3, colors: ["#5A5A5A"], location: LOC, badge: "Trending Designer" },
  { id: "p8", name: "Chiffon", brand: "Heritage Weaves", price: 43000, category: "Fabrics", rating: 4.4, img: 5, colors: ["#159B9B"], location: LOC, badge: "Top Seller" },
  { id: "p9", name: "Wool", brand: "Heritage Weaves", price: 13500, category: "Fabrics", rating: 4.6, img: 9, colors: ["#E2A615"], location: LOC, badge: "Community Favorite" },
  { id: "p10", name: "Tennis Shoes", brand: "Vela", price: 33500, category: "Footwear & Shoes", rating: 4.8, img: 6, colors: ["#E0457B", "#FFFFFF"], location: LOC, badge: "Trending Designer" },
  { id: "p11", name: "Leather Boots", brand: "Vela", price: 13500, category: "Footwear & Shoes", rating: 4.7, img: 2, colors: ["#1A1A1A"], location: LOC, badge: "Community Favorite" },
  { id: "p12", name: "Brown Heels", brand: "Vela", price: 13500, category: "Footwear & Shoes", rating: 4.5, img: 10, colors: ["#A0612B"], location: LOC, badge: "Community Favorite" },
  { id: "p13", name: "Lipstick", brand: "Glam By Mo", price: 33500, category: "Beauty Enhancements", rating: 4.9, img: 5, colors: ["#9C1B1B"], location: LOC, badge: "Trending Designer" },
  { id: "p14", name: "Essentials Oil", brand: "Glam By Mo", price: 43000, category: "Beauty Enhancements", rating: 4.6, img: 8, colors: ["#A0612B"], location: LOC, badge: "Top Seller" },
  { id: "p15", name: "Hair Band", brand: "Adorn", price: 33500, category: "Hair Accessories", rating: 4.3, img: 6, colors: ["#E0457B"], location: LOC, badge: "Trending Designer" },
  { id: "p16", name: "Hair Oil", brand: "Adorn", price: 43000, category: "Hair Accessories", rating: 4.5, img: 9, colors: ["#E2A615"], location: LOC, badge: "Top Seller" },
  { id: "p17", name: "Luggage", brand: "Coastline", price: 33500, category: "Handbags & Luggage", rating: 4.8, img: 7, colors: ["#159B9B"], location: LOC, badge: "Trending Designer" },
  { id: "p18", name: "Tote Bag", brand: "Coastline", price: 43000, category: "Handbags & Luggage", rating: 4.6, img: 4, colors: ["#E8E0D0"], location: LOC, badge: "Top Seller" },
];

// ---- Style services ----
export type Pro = {
  id: string;
  name: string;
  role: string;
  specialty: string;
  rating: number;
  reviews: number;
  rate: number;
  avatar: number;
  type: "Stylist" | "Makeup Artist" | "Designer";
};

export const PROS: Pro[] = [
  { id: "s1", name: "Isabella Reyes", role: "Senior Personal Stylist", specialty: "Editorial · Luxury · Old Money", rating: 4.9, reviews: 214, rate: 120, avatar: 1, type: "Stylist" },
  { id: "s2", name: "Marcus Bell", role: "Menswear Stylist", specialty: "Streetwear · Techwear · Smart Casual", rating: 4.8, reviews: 178, rate: 95, avatar: 2, type: "Stylist" },
  { id: "m1", name: "Naomi Cole", role: "Pro Makeup Artist", specialty: "Bridal · Editorial · Glam", rating: 5.0, reviews: 302, rate: 150, avatar: 4, type: "Makeup Artist" },
  { id: "m2", name: "Priya Sharma", role: "Makeup Artist", specialty: "Natural · Festival · SFX", rating: 4.7, reviews: 121, rate: 80, avatar: 5, type: "Makeup Artist" },
  { id: "d1", name: "Kofi Mensah", role: "Bespoke Designer", specialty: "Tailoring · Afro-luxury · Bridal", rating: 4.9, reviews: 96, rate: 200, avatar: 3, type: "Designer" },
  { id: "d2", name: "Elena Rossi", role: "Couture Designer", specialty: "Evening wear · Avant-garde", rating: 4.8, reviews: 84, rate: 240, avatar: 0, type: "Designer" },
];

// ---- Style boards / inspiration ----
export type Board = { id: string; title: string; tag: "Trending" | "Seasonal" | "Saved"; saves: number; img: number };
export const BOARDS: Board[] = [
  { id: "b1", title: "Old Money Aesthetic", tag: "Trending", saves: 1240, img: 3 },
  { id: "b2", title: "Luxury African Fashion", tag: "Trending", saves: 980, img: 5 },
  { id: "b3", title: "Parisian Minimalism", tag: "Seasonal", saves: 760, img: 1 },
  { id: "b4", title: "Techwear Future", tag: "Trending", saves: 540, img: 2 },
  { id: "b5", title: "Summer Coastal", tag: "Seasonal", saves: 670, img: 9 },
  { id: "b6", title: "Evening Glam", tag: "Saved", saves: 410, img: 0 },
  { id: "b7", title: "Smart Casual Office", tag: "Seasonal", saves: 320, img: 6 },
  { id: "b8", title: "Festival Energy", tag: "Saved", saves: 290, img: 10 },
];

// ---- Subscription plans ----
export const PLANS = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    yearly: 0,
    tagline: "Start your style journey",
    features: ["3 AI try-ons / month", "Basic wardrobe", "Community feed", "Standard renders"],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 14,
    yearly: 134,
    tagline: "For everyday fashion lovers",
    popular: true,
    features: ["Unlimited try-ons", "HD AI renders", "Full wardrobe AI", "AI lookbooks", "Priority stylist chat"],
  },
  {
    id: "premium",
    name: "Premium",
    monthly: 29,
    yearly: 278,
    tagline: "The complete atelier",
    features: ["Everything in Pro", "AI fashion shoots", "Avatar upgrades", "1:1 stylist sessions", "Designer collaborations", "Early trend access"],
  },
];

// ---- Outfit generator presets ----
export const PROMPT_PRESETS = [
  "Old money aesthetic",
  "Luxury African fashion",
  "Techwear outfit",
  "Paris fashion week look",
  "Coastal summer brunch",
  "Black-tie gala",
  "Smart casual office",
  "Festival streetwear",
];

export const OCCASIONS = ["Wedding", "Dinner Date", "Office", "Festival", "Gala", "Vacation", "Casual", "Interview"];

// ---- Onboarding options ----
export const STYLE_TAGS = ["Minimalist", "Streetwear", "Old Money", "Y2K", "Boho", "Techwear", "Afro-luxury", "Athleisure", "Vintage", "Avant-garde", "Smart Casual", "Glam"];
export const BRANDS = ["Zara", "Gucci", "The Row", "Telfar", "Prada", "Nike", "Bottega", "Loewe", "Local Designers"];
export const COLORS = ["#1A1A1A", "#FFFFFF", "#054A91", "#13B0B8", "#E43F00", "#8E9AAF", "#D4AF37", "#7B3FF2", "#E8C8B0"];
export const BODY_SHAPES = ["Hourglass", "Rectangle", "Triangle", "Inverted", "Oval", "Athletic"];

// ---- Workflow tracker stages ----
export const WORKFLOW_STAGES = [
  { key: "received", label: "Request Received", desc: "Your design brief was received" },
  { key: "tailoring", label: "In Tailoring", desc: "Estimated completion May 30, 2026" },
  { key: "stitch", label: "In Final Stitch", desc: "Finishing touches in progress" },
  { key: "delivery", label: "Ready for Delivery", desc: "Out for delivery soon" },
];

// ---- Immersive Studio: body types + fit recommendations ----
export type BodyType = {
  key: string;
  name: string;
  blurb: string;
  measurements: { label: string; value: string }[];
  tips: string[];
  looks: { img: number; name: string; reason: string }[];
};

export const BODY_TYPES: BodyType[] = [
  {
    key: "hourglass",
    name: "Hourglass",
    blurb: "Balanced bust and hips with a defined waist. Styles that follow your natural curves work best.",
    measurements: [
      { label: "Bust", value: "92 cm" },
      { label: "Waist", value: "68 cm" },
      { label: "Hips", value: "96 cm" },
      { label: "Height", value: "168 cm" },
    ],
    tips: ["Cinched waists", "Wrap & bodycon silhouettes", "High-waisted bottoms"],
    looks: [
      { img: 0, name: "Wrap Midi Dress", reason: "Defines your waistline and follows your curves." },
      { img: 1, name: "Belted Jumpsuit", reason: "Accentuates the balanced bust-to-hip ratio." },
      { img: 11, name: "High-waist Set", reason: "Elongates while highlighting your waist." },
      { img: 5, name: "Bodycon Gown", reason: "Hugs your silhouette for an elegant line." },
    ],
  },
  {
    key: "pear",
    name: "Pear / Triangle",
    blurb: "Hips wider than the bust. Draw the eye upward and balance your lower half.",
    measurements: [
      { label: "Bust", value: "86 cm" },
      { label: "Waist", value: "70 cm" },
      { label: "Hips", value: "102 cm" },
      { label: "Height", value: "165 cm" },
    ],
    tips: ["Statement shoulders", "A-line skirts", "Boat & off-shoulder necklines"],
    looks: [
      { img: 2, name: "Structured Blazer", reason: "Adds shoulder definition to balance your hips." },
      { img: 6, name: "A-line Midi", reason: "Skims the hips without clinging." },
      { img: 3, name: "Off-shoulder Top", reason: "Pulls focus to your upper body." },
      { img: 9, name: "Wide-leg Trouser", reason: "Creates a long, balanced lower line." },
    ],
  },
  {
    key: "rectangle",
    name: "Rectangle / Athletic",
    blurb: "Bust, waist and hips are similar. Create curves and definition with layering and texture.",
    measurements: [
      { label: "Bust", value: "88 cm" },
      { label: "Waist", value: "76 cm" },
      { label: "Hips", value: "90 cm" },
      { label: "Height", value: "172 cm" },
    ],
    tips: ["Peplum & ruffles", "Belts to define waist", "Layered textures"],
    looks: [
      { img: 8, name: "Peplum Top", reason: "Adds curve at the waist and hip." },
      { img: 4, name: "Belted Coat", reason: "Carves out a waistline." },
      { img: 7, name: "Ruffle Dress", reason: "Builds dimension and movement." },
      { img: 10, name: "Layered Knit Set", reason: "Texture creates the illusion of curves." },
    ],
  },
];

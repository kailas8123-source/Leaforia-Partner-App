export type OrderStatus = "new" | "accepted" | "preparing" | "dispatched" | "delivered" | "cancelled";
export type PaymentStatus = "paid" | "pending" | "refunded";
export type KYCStatus = "not_started" | "pending" | "approved" | "rejected";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  inStock: boolean;
  description: string;
  image: string;
  sold: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  address: string;
  placedAt: string;
  deliveryTime: string;
  rating?: number;
  review?: string;
}

export interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  date: string;
  balance: number;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  type: "info" | "promo" | "alert" | "tip";
  date: string;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  orderId: string;
  sellerReply?: string;
}

export interface Promotion {
  id: string;
  title: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  productIds: string[];
  startDate: string;
  endDate: string;
  active: boolean;
  views: number;
  conversions: number;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Money Plant",
    category: "Indoor Plants",
    price: 299,
    stock: 45,
    inStock: true,
    description: "Low maintenance indoor plant, excellent for air purification",
    image: "plant",
    sold: 234,
  },
  {
    id: "p2",
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 449,
    stock: 0,
    inStock: false,
    description: "Hardy succulent perfect for low-light environments",
    image: "plant",
    sold: 187,
  },
  {
    id: "p3",
    name: "Peace Lily",
    category: "Flowering Plants",
    price: 599,
    stock: 18,
    inStock: true,
    description: "Elegant white blooms, excellent air purifier",
    image: "plant",
    sold: 142,
  },
  {
    id: "p4",
    name: "Succulent Mix Pack",
    category: "Succulents",
    price: 799,
    stock: 32,
    inStock: true,
    description: "Set of 5 mixed succulents in terracotta pots",
    image: "plant",
    sold: 398,
  },
  {
    id: "p5",
    name: "Ceramic Pot Set",
    category: "Accessories",
    price: 1299,
    stock: 12,
    inStock: true,
    description: "Set of 3 handcrafted ceramic pots in pastel shades",
    image: "pot",
    sold: 89,
  },
  {
    id: "p6",
    name: "Bamboo Palm",
    category: "Indoor Plants",
    price: 1199,
    stock: 8,
    inStock: true,
    description: "Tropical palm perfect for large spaces",
    image: "plant",
    sold: 56,
  },
  {
    id: "p7",
    name: "Plant Food Fertilizer",
    category: "Accessories",
    price: 349,
    stock: 67,
    inStock: true,
    description: "Organic slow-release fertilizer, 200g pack",
    image: "box",
    sold: 312,
  },
  {
    id: "p8",
    name: "Monstera Deliciosa",
    category: "Indoor Plants",
    price: 899,
    stock: 3,
    inStock: true,
    description: "Iconic split-leaf tropical plant",
    image: "plant",
    sold: 201,
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "o1",
    orderNumber: "LF-2024-001",
    customerName: "Priya Sharma",
    customerPhone: "+91 98765 43210",
    items: [
      { productId: "p1", productName: "Money Plant", quantity: 2, price: 299 },
      { productId: "p5", productName: "Ceramic Pot Set", quantity: 1, price: 1299 },
    ],
    total: 1897,
    status: "new",
    paymentStatus: "paid",
    address: "42 Green Park, New Delhi 110016",
    placedAt: "2024-01-15T10:30:00Z",
    deliveryTime: "2-3 days",
  },
  {
    id: "o2",
    orderNumber: "LF-2024-002",
    customerName: "Rahul Verma",
    customerPhone: "+91 87654 32109",
    items: [
      { productId: "p4", productName: "Succulent Mix Pack", quantity: 1, price: 799 },
    ],
    total: 799,
    status: "accepted",
    paymentStatus: "paid",
    address: "15 MG Road, Bangalore 560001",
    placedAt: "2024-01-15T09:15:00Z",
    deliveryTime: "2-3 days",
  },
  {
    id: "o3",
    orderNumber: "LF-2024-003",
    customerName: "Anita Patel",
    customerPhone: "+91 76543 21098",
    items: [
      { productId: "p3", productName: "Peace Lily", quantity: 1, price: 599 },
      { productId: "p7", productName: "Plant Food Fertilizer", quantity: 2, price: 349 },
    ],
    total: 1297,
    status: "preparing",
    paymentStatus: "paid",
    address: "8 Juhu Beach Road, Mumbai 400049",
    placedAt: "2024-01-14T16:45:00Z",
    deliveryTime: "Next day",
  },
  {
    id: "o4",
    orderNumber: "LF-2024-004",
    customerName: "Karthik Subramanian",
    customerPhone: "+91 65432 10987",
    items: [
      { productId: "p8", productName: "Monstera Deliciosa", quantity: 1, price: 899 },
    ],
    total: 899,
    status: "dispatched",
    paymentStatus: "paid",
    address: "22 Anna Nagar, Chennai 600040",
    placedAt: "2024-01-13T11:20:00Z",
    deliveryTime: "Today",
  },
  {
    id: "o5",
    orderNumber: "LF-2024-005",
    customerName: "Meena Krishnan",
    customerPhone: "+91 54321 09876",
    items: [
      { productId: "p6", productName: "Bamboo Palm", quantity: 1, price: 1199 },
      { productId: "p5", productName: "Ceramic Pot Set", quantity: 1, price: 1299 },
    ],
    total: 2498,
    status: "delivered",
    paymentStatus: "paid",
    address: "5 Koramangala, Bangalore 560034",
    placedAt: "2024-01-10T08:00:00Z",
    deliveryTime: "Delivered",
    rating: 5,
    review: "Beautiful plants, packed very well. Will order again!",
  },
  {
    id: "o6",
    orderNumber: "LF-2024-006",
    customerName: "Suresh Nair",
    customerPhone: "+91 43210 98765",
    items: [
      { productId: "p1", productName: "Money Plant", quantity: 3, price: 299 },
    ],
    total: 897,
    status: "delivered",
    paymentStatus: "paid",
    address: "10 Marine Drive, Kochi 682001",
    placedAt: "2024-01-08T14:30:00Z",
    deliveryTime: "Delivered",
    rating: 4,
    review: "Good quality plants. Packaging could be better.",
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "t1", type: "credit", amount: 1897, description: "Order LF-2024-001 payout", date: "2024-01-15", balance: 12450 },
  { id: "t2", type: "credit", amount: 799, description: "Order LF-2024-002 payout", date: "2024-01-15", balance: 10553 },
  { id: "t3", type: "debit", amount: 5000, description: "Withdrawal to HDFC ****4521", date: "2024-01-14", balance: 9754 },
  { id: "t4", type: "credit", amount: 2498, description: "Order LF-2024-005 payout", date: "2024-01-12", balance: 14754 },
  { id: "t5", type: "credit", amount: 150, description: "Promotional bonus", date: "2024-01-12", balance: 12256 },
  { id: "t6", type: "credit", amount: 897, description: "Order LF-2024-006 payout", date: "2024-01-10", balance: 12106 },
  { id: "t7", type: "debit", amount: 2000, description: "Withdrawal to HDFC ****4521", date: "2024-01-08", balance: 11209 },
  { id: "t8", type: "credit", amount: 1299, description: "Order LF-2023-098 payout", date: "2024-01-05", balance: 13209 },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "a1",
    title: "Festival Sale Campaign",
    body: "List your plants for the upcoming Pongal-Sankranti season. Products listed before Jan 20 get featured placement.",
    type: "promo",
    date: "2024-01-15",
  },
  {
    id: "a2",
    title: "New Packaging Guidelines",
    body: "Updated packaging standards effective Feb 1. Use bubble wrap for all ceramic and glass items to reduce breakage claims.",
    type: "info",
    date: "2024-01-12",
  },
  {
    id: "a3",
    title: "Payout Schedule Update",
    body: "Payouts now processed every Monday and Thursday. Minimum withdrawal threshold reduced to Rs. 500.",
    type: "alert",
    date: "2024-01-10",
  },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    customerName: "Meena Krishnan",
    rating: 5,
    comment: "Beautiful plants, packed very well. Will order again!",
    date: "2024-01-12",
    orderId: "o5",
  },
  {
    id: "r2",
    customerName: "Suresh Nair",
    rating: 4,
    comment: "Good quality plants. Packaging could be better.",
    date: "2024-01-10",
    orderId: "o6",
    sellerReply: "Thank you for the feedback! We've improved our packaging.",
  },
  {
    id: "r3",
    customerName: "Deepika Rao",
    rating: 5,
    comment: "Exactly as described. Healthy plants delivered on time.",
    date: "2024-01-05",
    orderId: "o_old1",
  },
  {
    id: "r4",
    customerName: "Amit Joshi",
    rating: 3,
    comment: "Plant was slightly wilted on arrival but recovered after watering.",
    date: "2023-12-28",
    orderId: "o_old2",
  },
];

export const MOCK_PROMOTIONS: Promotion[] = [
  {
    id: "promo1",
    title: "New Year Green Sale",
    discountType: "percentage",
    discountValue: 15,
    productIds: ["p1", "p3", "p4"],
    startDate: "2024-01-01",
    endDate: "2024-01-31",
    active: true,
    views: 1240,
    conversions: 87,
  },
  {
    id: "promo2",
    title: "Bundle Discount on Pots",
    discountType: "fixed",
    discountValue: 200,
    productIds: ["p5"],
    startDate: "2024-01-10",
    endDate: "2024-01-20",
    active: false,
    views: 340,
    conversions: 23,
  },
];

export const WEEKLY_EARNINGS = [4200, 6800, 5400, 7200, 8900, 6100, 9400];
export const MONTHLY_EARNINGS = [32000, 45000, 38000, 52000, 61000, 48000];

export interface CatalogPlant {
  id: string;
  name: string;
  aliases: string[];
  category: string;
  suggestedPrice: number;
  emoji: string;
}

export const LEAFORIA_CATALOG: CatalogPlant[] = [
  { id: "c1", name: "Money Plant", aliases: ["pothos", "epipremnum", "money plant", "मनी प्लांट", "पैसा पौधा", "golden pothos"], category: "Indoor Plants", suggestedPrice: 299, emoji: "🪴" },
  { id: "c2", name: "Snake Plant", aliases: ["sansevieria", "snake plant", "सांप पौधा", "mother in law tongue"], category: "Indoor Plants", suggestedPrice: 449, emoji: "🌿" },
  { id: "c3", name: "Peace Lily", aliases: ["spathiphyllum", "peace lily", "शांति लिली", "white lily"], category: "Flowering Plants", suggestedPrice: 599, emoji: "🌸" },
  { id: "c4", name: "Aloe Vera", aliases: ["aloe", "aloe vera", "ghritkumari", "घृतकुमारी", "कुआरपाठा"], category: "Succulents", suggestedPrice: 199, emoji: "🌵" },
  { id: "c5", name: "Rose", aliases: ["rose", "gulab", "गुलाब", "red rose", "pink rose"], category: "Flowering Plants", suggestedPrice: 349, emoji: "🌹" },
  { id: "c6", name: "Tulsi", aliases: ["holy basil", "tulsi", "तुलसी", "basil", "ocimum"], category: "Indoor Plants", suggestedPrice: 99, emoji: "🌱" },
  { id: "c7", name: "Bamboo Palm", aliases: ["bamboo", "bamboo palm", "बांस", "chamaedorea"], category: "Indoor Plants", suggestedPrice: 699, emoji: "🎋" },
  { id: "c8", name: "Jade Plant", aliases: ["jade", "jade plant", "crassula", "मोटी पत्ती", "rubber plant"], category: "Succulents", suggestedPrice: 349, emoji: "🌿" },
  { id: "c9", name: "ZZ Plant", aliases: ["zz plant", "zamioculcas", "zanzibar gem", "जेड जेड"], category: "Indoor Plants", suggestedPrice: 599, emoji: "🪴" },
  { id: "c10", name: "Monstera", aliases: ["monstera", "swiss cheese plant", "मॉन्स्टेरा", "split leaf", "monstera deliciosa"], category: "Indoor Plants", suggestedPrice: 799, emoji: "🌿" },
  { id: "c11", name: "Spider Plant", aliases: ["spider plant", "chlorophytum", "spider", "मकड़ी पौधा"], category: "Indoor Plants", suggestedPrice: 249, emoji: "🪴" },
  { id: "c12", name: "Hibiscus", aliases: ["hibiscus", "gudhal", "गुड़हल", "China rose", "जासवंद"], category: "Flowering Plants", suggestedPrice: 299, emoji: "🌺" },
  { id: "c13", name: "Marigold", aliases: ["marigold", "genda", "गेंदा", "tagetes", "french marigold"], category: "Flowering Plants", suggestedPrice: 79, emoji: "🌼" },
  { id: "c14", name: "Bougainvillea", aliases: ["bougainvillea", "bouganvilla", "बोगेनविलिया", "paper flower", "kagaz phool"], category: "Outdoor Plants", suggestedPrice: 449, emoji: "🌸" },
  { id: "c15", name: "Cactus Mix", aliases: ["cactus", "cacti", "कैक्टस", "desert plant"], category: "Succulents", suggestedPrice: 299, emoji: "🌵" },
  { id: "c16", name: "Ficus", aliases: ["ficus", "fig tree", "banyan", "फाइकस", "rubber tree"], category: "Indoor Plants", suggestedPrice: 899, emoji: "🌳" },
  { id: "c17", name: "Boston Fern", aliases: ["fern", "boston fern", "फर्न", "sword fern"], category: "Indoor Plants", suggestedPrice: 399, emoji: "🌿" },
  { id: "c18", name: "Lucky Bamboo", aliases: ["lucky bamboo", "dracaena", "लकी बांस", "feng shui bamboo"], category: "Indoor Plants", suggestedPrice: 249, emoji: "🎋" },
  { id: "c19", name: "Croton", aliases: ["croton", "codiaeum", "क्रोटन", "garden croton"], category: "Outdoor Plants", suggestedPrice: 349, emoji: "🌿" },
  { id: "c20", name: "Lavender", aliases: ["lavender", "lavandula", "लैवेंडर", "english lavender"], category: "Flowering Plants", suggestedPrice: 499, emoji: "💜" },
  { id: "c21", name: "Chrysanthemum", aliases: ["chrysanthemum", "guldaudi", "गुलदाउदी", "mums", "shevanti"], category: "Flowering Plants", suggestedPrice: 199, emoji: "🌼" },
  { id: "c22", name: "Jasmine", aliases: ["jasmine", "mogra", "मोगरा", "chameli", "चमेली", "juhi", "रात की रानी"], category: "Flowering Plants", suggestedPrice: 299, emoji: "🌸" },
  { id: "c23", name: "Rubber Plant", aliases: ["rubber plant", "ficus elastica", "रबर प्लांट", "rubber tree"], category: "Indoor Plants", suggestedPrice: 649, emoji: "🌿" },
  { id: "c24", name: "Bird of Paradise", aliases: ["bird of paradise", "strelitzia", "tropical plant"], category: "Outdoor Plants", suggestedPrice: 1299, emoji: "🌴" },
  { id: "c25", name: "Pothos Marble Queen", aliases: ["marble queen", "pothos", "marble pothos", "white pothos"], category: "Indoor Plants", suggestedPrice: 349, emoji: "🪴" },
  { id: "c26", name: "Aglaonema", aliases: ["aglaonema", "chinese evergreen", "अग्लोनेमा", "red aglaonema"], category: "Indoor Plants", suggestedPrice: 549, emoji: "🌿" },
  { id: "c27", name: "Dieffenbachia", aliases: ["dieffenbachia", "dumb cane", "डिफेनबैकिया"], category: "Indoor Plants", suggestedPrice: 449, emoji: "🌿" },
  { id: "c28", name: "Areca Palm", aliases: ["areca palm", "areca", "अरेका पाम", "butterfly palm", "golden palm"], category: "Indoor Plants", suggestedPrice: 799, emoji: "🌴" },
  { id: "c29", name: "Adenium", aliases: ["adenium", "desert rose", "desert plant", "एडेनियम"], category: "Flowering Plants", suggestedPrice: 399, emoji: "🌹" },
  { id: "c30", name: "Anthurium", aliases: ["anthurium", "flamingo flower", "एन्थुरियम", "red anthurium"], category: "Flowering Plants", suggestedPrice: 699, emoji: "🌺" },
  { id: "c31", name: "Philodendron", aliases: ["philodendron", "heart leaf", "फिलोडेंड्रोन", "brasil"], category: "Indoor Plants", suggestedPrice: 499, emoji: "🌿" },
  { id: "c32", name: "Echeveria", aliases: ["echeveria", "succulent rosette", "hen and chicks", "एकेवेरिया"], category: "Succulents", suggestedPrice: 199, emoji: "🌵" },
  { id: "c33", name: "Kalanchoe", aliases: ["kalanchoe", "flaming katy", "कलंचो", "flowering succulent"], category: "Succulents", suggestedPrice: 299, emoji: "🌸" },
  { id: "c34", name: "Mango Plant", aliases: ["mango", "aam", "आम", "mango plant", "mango tree sapling"], category: "Outdoor Plants", suggestedPrice: 349, emoji: "🥭" },
  { id: "c35", name: "Lemon Tree", aliases: ["lemon", "nimbu", "नींबू", "citrus", "lemon plant"], category: "Outdoor Plants", suggestedPrice: 499, emoji: "🍋" },
  { id: "c36", name: "Curry Leaf Plant", aliases: ["curry leaf", "kadi patta", "कड़ी पत्ता", "meetha neem", "मीठा नीम"], category: "Outdoor Plants", suggestedPrice: 149, emoji: "🌱" },
  { id: "c37", name: "Mint", aliases: ["mint", "pudina", "पुदीना", "spearmint", "peppermint"], category: "Indoor Plants", suggestedPrice: 79, emoji: "🌱" },
  { id: "c38", name: "Coriander Plant", aliases: ["coriander", "dhania", "धनिया", "cilantro"], category: "Indoor Plants", suggestedPrice: 49, emoji: "🌿" },
  { id: "c39", name: "Air Plant", aliases: ["air plant", "tillandsia", "tillandsia", "हवा पौधा", "no soil plant"], category: "Indoor Plants", suggestedPrice: 249, emoji: "🌱" },
  { id: "c40", name: "Peperomia", aliases: ["peperomia", "radiator plant", "पेपेरोमिया", "baby rubber plant"], category: "Indoor Plants", suggestedPrice: 349, emoji: "🪴" },
  { id: "c41", name: "String of Pearls", aliases: ["string of pearls", "senecio", "pearl plant", "मोती माला पौधा"], category: "Succulents", suggestedPrice: 399, emoji: "🌵" },
  { id: "c42", name: "Haworthia", aliases: ["haworthia", "zebra plant", "zebra cactus", "हैवर्थिया"], category: "Succulents", suggestedPrice: 249, emoji: "🌵" },
  { id: "c43", name: "Dahlia", aliases: ["dahlia", "डहेलिया", "dahlia flower"], category: "Flowering Plants", suggestedPrice: 199, emoji: "🌸" },
  { id: "c44", name: "Sunflower Plant", aliases: ["sunflower", "surajmukhi", "सूरजमुखी", "helianthus"], category: "Outdoor Plants", suggestedPrice: 129, emoji: "🌻" },
  { id: "c45", name: "Bamboo", aliases: ["bamboo", "baans", "बांस", "lucky bamboo", "giant bamboo"], category: "Outdoor Plants", suggestedPrice: 599, emoji: "🎋" },
];


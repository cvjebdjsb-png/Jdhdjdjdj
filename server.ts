import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "database.json");
const UPLOADS_DIR = path.resolve(process.cwd(), "public/uploads");

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use("/uploads", express.static(UPLOADS_DIR));

// Admin authentication storage & token
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "@ABDULLAH_01343030051";
const activeAdminTokens = new Set<string>();

// Data Types
export interface Product {
  id: string;
  name: string;
  description: string;
  category: "ছেলেদের" | "মেয়েদের" | "বাচ্চাদের";
  oldPrice: number;
  offerPrice: number;
  discount: number;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  inStock: boolean;
  createdAt: string;
  isDeleted: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  district: string;
  thana: string;
  address: string;
  productId: string;
  productName: string;
  productImage: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
  productPrice: number;
  deliveryCharge: number;
  totalAmount: number;
  paymentMethod: string;
  status: "নতুন অর্ডার" | "অর্ডার নিশ্চিত" | "প্যাকেজ প্রস্তুত" | "পাঠানো হয়েছে" | "ডেলিভারি সম্পন্ন" | "বাতিল";
  createdAt: string;
  isDeleted: boolean;
}

export interface BannerConfig {
  id: string;
  heading: string;
  description: string;
  buttonText: string;
  imageUrl: string;
  mobileImageUrl?: string;
  badge: string;
  isDeleted: boolean;
}

export interface CategoryCard {
  id: string;
  name: "ছেলেদের" | "মেয়েদের" | "বাচ্চাদের";
  tagline: string;
  imageUrl: string;
}

export interface SocialLinks {
  facebook: string;
  tiktok: string;
}

export interface AppDatabase {
  products: Product[];
  orders: Order[];
  banner: BannerConfig;
  categories: CategoryCard[];
  bulletPoints: string[];
  socialLinks: SocialLinks;
}

// Initial Seed Data with high-end luxury fashion items & real generated images
function getInitialSeedData(): AppDatabase {
  return {
    socialLinks: {
      facebook: "https://facebook.com",
      tiktok: "https://tiktok.com",
    },
    banner: {
      id: "b-1",
      heading: "The Royal Elegance — Winter Collection 2026",
      description: "আভিজাত্য ও আধুনিক ফ্যাশনের অনন্য সমন্বয়। সারা বাংলাদেশে নির্ভরযোগ্য ক্যাশ অন ডেলিভারি সুবিধা।",
      buttonText: "কালেকশন দেখুন",
      imageUrl: "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
      mobileImageUrl: "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
      badge: "SLY SHOP LUXURY EDITION",
      isDeleted: false,
    },
    categories: [
      {
        id: "cat-men",
        name: "ছেলেদের",
        tagline: "রয়েল পাঞ্জাবি, ব্লেজার ও প্রিমিয়াম শেরওয়ানি",
        imageUrl: "/src/assets/images/category_men_collection_1795820111705.jpg",
      },
      {
        id: "cat-women",
        name: "মেয়েদের",
        tagline: "ডিজাইনার সিল্ক শাড়ি, লেহেঙ্গা ও থ্রি-পিস",
        imageUrl: "/src/assets/images/category_women_collection_1795820111805.jpg",
      },
      {
        id: "cat-kids",
        name: "বাচ্চাদের",
        tagline: "কিউট ও আরামদায়ক ফেস্টিভ পার্টি কালেকশন",
        imageUrl: "/src/assets/images/category_kids_collection_1795820112887.jpg",
      },
    ],
    bulletPoints: [
      "নতুন নতুন Fashion Collection",
      "সারা বাংলাদেশে Home Delivery",
      "Cash on Delivery সুবিধা",
      "Gift দিতে WhatsApp-এ যোগাযোগ করুন",
      "উন্নত Quality ও সাশ্রয়ী দাম",
    ],
    products: [
      {
        id: "sly-p1",
        name: "রয়েল আইভরি হ্যান্ডক্রাফটেড গোল্ডেন পাঞ্জাবি",
        description: "প্রিমিয়াম তুলা ও সিল্কের মিশ্রণে তৈরি রাজকীয় পাঞ্জাবি। কলার ও বোতামের অংশে সূক্ষ্ম সোনালী জরির নকশা করা হয়েছে। যেকোনো উৎসব বা বিশেষ দিনে আভিজাত্য ফুটিয়ে তুলবে।",
        category: "ছেলেদের",
        oldPrice: 3800,
        offerPrice: 2850,
        discount: 25,
        images: [
          "/src/assets/images/product_royal_panjabi_1795820113721.jpg",
          "/src/assets/images/category_men_collection_1795820111705.jpg",
          "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
        ],
        colors: ["আইভরি হোয়াইট", "রয়াল গোল্ড", "ক্রিম বেজ"],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 35,
        inStock: true,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      },
      {
        id: "sly-p2",
        name: "অরগানজা সিল্ক রয়্যাল গ্রিন ডিজাইনার শাড়ি",
        description: "অরগানজা সিল্ক কাপড়ে কারিগরদের নিখুঁত হাতে বোনা সোনালী জরির পাড় ও বুটিক কাজ। সাথে রয়েছে ম্যাচিং ব্লাউজ পিস। পরলে স্নিগ্ধ ও আভিজাত্যপূর্ণ লুক নিশ্চিত করবে।",
        category: "মেয়েদের",
        oldPrice: 5200,
        offerPrice: 3890,
        discount: 25,
        images: [
          "/src/assets/images/product_designer_saree_1795820112726.jpg",
          "/src/assets/images/category_women_collection_1795820111805.jpg",
          "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
        ],
        colors: ["রয়েল গ্রিন", "গোল্ডেন শ্যাম্পেন", "মেরুন লাল"],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 20,
        inStock: true,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      },
      {
        id: "sly-p3",
        name: "কিডস ফেস্টিভ গোল্ডেন কুর্তা ও লেহেঙ্গা সেট",
        description: "বাচ্চাদের জন্য অত্যন্ত নরম ও আরামদায়ক পার্টি কালেকশন। খাঁটি সুতি আস্তরণসহ প্রিমিয়াম জর্জেট ফিনিশ, যাতে শিশুরা দীর্ঘক্ষণ স্বাচ্ছন্দ্যে থাকতে পারে।",
        category: "বাচ্চাদের",
        oldPrice: 2800,
        offerPrice: 2100,
        discount: 25,
        images: [
          "/src/assets/images/category_kids_collection_1795820112887.jpg",
          "/src/assets/images/product_royal_panjabi_1795820113721.jpg",
          "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
        ],
        colors: ["ক্রিম গোল্ড", "লাইট পিংক", "স্কাই ব্লু"],
        sizes: ["M", "L", "XL"],
        stock: 18,
        inStock: true,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      },
      {
        id: "sly-p4",
        name: "ব্যাসপোক ক্রিম সাটিন লাক্সারি গাউন ড্রেস",
        description: "আন্তর্জাতিক ফ্যাশন রানওয়ের অনুপ্রেরণায় তৈরি ক্রিম সাটিন ম্যাক্সি ইভনিং ড্রেস। মসৃণ ড্র্যাপ ও সাইড স্লিট ডিজাইন পরিধানকারীকে দেবে অনন্য আবেদন।",
        category: "মেয়েদের",
        oldPrice: 6500,
        offerPrice: 4850,
        discount: 25,
        images: [
          "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
          "/src/assets/images/category_women_collection_1795820111805.jpg",
          "/src/assets/images/product_designer_saree_1795820112726.jpg",
        ],
        colors: ["শ্যাম্পেন বেজ", "আইভরি", "ডার্ক চকলেট"],
        sizes: ["M", "L", "XL"],
        stock: 14,
        inStock: true,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      },
      {
        id: "sly-p5",
        name: "লাক্সারি হ্যান্ড-এমব্রয়ডারি শেরওয়ানি সেট",
        description: "ওয়েডিং ও রয়্যাল পার্টির জন্য মাস্টারপিস শেরওয়ানি। গোল্ডেন থ্রেড ওয়ার্ক ও প্রিমিয়াম স্টোল সমৃদ্ধ এই কালেকশনটি আপনার রাজকীয় উপস্থিতি নিশ্চিত করে।",
        category: "ছেলেদের",
        oldPrice: 8500,
        offerPrice: 6500,
        discount: 24,
        images: [
          "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
          "/src/assets/images/category_men_collection_1795820111705.jpg",
          "/src/assets/images/product_royal_panjabi_1795820113721.jpg",
        ],
        colors: ["রয়েল ক্রিম", "গোল্ডেন ব্রাউন", "ডিপ ব্ল্যাক"],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 12,
        inStock: true,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      },
      {
        id: "sly-p6",
        name: "লিটল প্রিন্স শাহি কুর্তা পাজামা কম্বো",
        description: "ছোট বাবুদের জন্য অভিজাত ডিজাইনের শাহি কুর্তা। কোনো ধরণের অস্বস্তি ছাড়া সারাদিন পরার উপযোগী সফট ফেব্রিক ও গর্জিয়াস বাটন ডিটেইলিং।",
        category: "বাচ্চাদের",
        oldPrice: 2400,
        offerPrice: 1750,
        discount: 27,
        images: [
          "/src/assets/images/category_kids_collection_1795820112887.jpg",
          "/src/assets/images/product_royal_panjabi_1795820113721.jpg",
          "/src/assets/images/category_men_collection_1795820111705.jpg",
        ],
        colors: ["গোল্ডেন আইভরি", "রয়েল নেভি", "মারুন"],
        sizes: ["M", "L", "XL"],
        stock: 22,
        inStock: true,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      },
      {
        id: "sly-p7",
        name: "জরি বুটা কারুকার্য খাদি কট সিল্ক শাড়ি",
        description: "ঐতিহ্যবাহী দেশীয় বয়নশিল্প ও আধুনিক ফ্যাশনের মেলবন্ধন। সিল্ক খাদি টেক্সচার এবং আঁচলে ভারী গোল্ডেন জরি ও সুতার কাজ। ক্যাজুয়াল বা পার্টি উভয় পরিবেশেই দারুণ।",
        category: "মেয়েদের",
        oldPrice: 4200,
        offerPrice: 3200,
        discount: 24,
        images: [
          "/src/assets/images/category_women_collection_1795820111805.jpg",
          "/src/assets/images/product_designer_saree_1795820112726.jpg",
          "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
        ],
        colors: ["গোল্ডেন সিল্ক", "অলিভ গ্রিন", "রোজ পিংক"],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 19,
        inStock: true,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      },
      {
        id: "sly-p8",
        name: "ক্লাসিক ব্লেন্ডেড লিনেন ক্যাজুয়াল পাঞ্জাবি",
        description: "প্রতিদিনের পরিধান কিংবা জুমার নামাজে পরার মতো রুচিশীল লিনেন পাঞ্জাবি। ব্রেথিবল ফেব্রিক এবং মার্জিত বাটন লাইন।",
        category: "ছেলেদের",
        oldPrice: 2600,
        offerPrice: 1950,
        discount: 25,
        images: [
          "/src/assets/images/category_men_collection_1795820111705.jpg",
          "/src/assets/images/product_royal_panjabi_1795820113721.jpg",
          "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
        ],
        colors: ["হালকা বাদামী", "অফ-হোয়াইট", "অলিভ"],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 40,
        inStock: true,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      },
    ],
    orders: [
      {
        id: "ord-seed-1",
        orderNumber: "SLY-1001",
        customerName: "আব্দুল করিম",
        phone: "01711223344",
        district: "ঢাকা",
        thana: "ধানমন্ডি",
        address: "রোড নং ৮, বাড়ি ১২, ধানমন্ডি, ঢাকা",
        productId: "sly-p1",
        productName: "রয়েল আইভরি হ্যান্ডক্রাফটেড গোল্ডেন পাঞ্জাবি",
        productImage: "/src/assets/images/product_royal_panjabi_1795820113721.jpg",
        selectedColor: "আইভরি হোয়াইট",
        selectedSize: "L",
        quantity: 1,
        productPrice: 2850,
        deliveryCharge: 70,
        totalAmount: 2920,
        paymentMethod: "Cash on Delivery (ক্যাশ অন ডেলিভারি)",
        status: "অর্ডার নিশ্চিত",
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        isDeleted: false,
      },
      {
        id: "ord-seed-2",
        orderNumber: "SLY-1002",
        customerName: "মাহমুদা খাতুন",
        phone: "01822334455",
        district: "মৌলভীবাজার",
        thana: "জুড়ী",
        address: "ভবানীগঞ্জ বাজার রোড, জুড়ী, মৌলভীবাজার",
        productId: "sly-p2",
        productName: "অরগানজা সিল্ক রয়্যাল গ্রিন ডিজাইনার শাড়ি",
        productImage: "/src/assets/images/product_designer_saree_1795820112726.jpg",
        selectedColor: "রয়েল গ্রিন",
        selectedSize: "M",
        quantity: 1,
        productPrice: 3890,
        deliveryCharge: 130,
        totalAmount: 4020,
        paymentMethod: "Cash on Delivery (ক্যাশ অন ডেলিভারি)",
        status: "নতুন অর্ডার",
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        isDeleted: false,
      },
    ],
  };
}

// Database Read & Write Helpers
function readDb(): AppDatabase {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const seed = getInitialSeedData();
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf-8");
      return seed;
    }
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const data: AppDatabase = JSON.parse(raw);
    if (!data.socialLinks) {
      data.socialLinks = { facebook: "https://facebook.com", tiktok: "https://tiktok.com" };
    }
    return data;
  } catch (error) {
    console.error("Error reading database, falling back to seed:", error);
    const seed = getInitialSeedData();
    fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

function writeDb(data: AppDatabase): void {
  const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tempFile, DB_FILE);
}

// Authentication Middleware
function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "অননুমোদিত এক্সেস! অনুগ্রহ করে লগইন করুন।" });
  }
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!activeAdminTokens.has(token)) {
    return res.status(401).json({ error: "সেশন মেয়াদোত্তীর্ণ বা অবৈধ টোকেন।" });
  }
  next();
}

// ================= API ROUTES =================

// 1. Admin Login
app.post("/api/admin/login", (req, res) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ error: "পাসওয়ার্ড প্রদান করুন।" });
  }

  // Exact password check required: @ABDULLAH_01343030051
  if (password === ADMIN_PASSWORD) {
    const token = crypto.randomBytes(32).toString("hex");
    activeAdminTokens.add(token);
    return res.json({
      success: true,
      token,
      message: "সফলভাবে এডমিন প্যানেলে লগইন হয়েছে।",
    });
  }

  return res.status(401).json({ error: "ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিন।" });
});

// Admin Verify Session
app.get("/api/admin/verify", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.json({ authenticated: false });
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  res.json({ authenticated: activeAdminTokens.has(token) });
});

// Admin Logout
app.post("/api/admin/logout", (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();
    activeAdminTokens.delete(token);
  }
  res.json({ success: true });
});

// 2. Banner API
app.get("/api/banner", (req, res) => {
  const db = readDb();
  res.json(db.banner);
});

app.put("/api/banner", requireAdmin, (req, res) => {
  const db = readDb();
  const { heading, description, buttonText, imageUrl, mobileImageUrl, badge } = req.body;
  db.banner = {
    ...db.banner,
    heading: heading ?? db.banner.heading,
    description: description ?? db.banner.description,
    buttonText: buttonText ?? db.banner.buttonText,
    imageUrl: imageUrl ?? db.banner.imageUrl,
    mobileImageUrl: mobileImageUrl ?? db.banner.mobileImageUrl,
    badge: badge ?? db.banner.badge,
  };
  writeDb(db);
  res.json({ success: true, banner: db.banner });
});

// 3. Category Cards API
app.get("/api/categories", (req, res) => {
  const db = readDb();
  res.json(db.categories);
});

app.put("/api/categories/:id", requireAdmin, (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const { name, tagline, imageUrl } = req.body;
  const categoryIndex = db.categories.findIndex((c) => c.id === id);
  if (categoryIndex === -1) {
    return res.status(404).json({ error: "ক্যাটেগরি পাওয়া যায়নি" });
  }
  db.categories[categoryIndex] = {
    ...db.categories[categoryIndex],
    name: name ?? db.categories[categoryIndex].name,
    tagline: tagline ?? db.categories[categoryIndex].tagline,
    imageUrl: imageUrl ?? db.categories[categoryIndex].imageUrl,
  };
  writeDb(db);
  res.json({ success: true, category: db.categories[categoryIndex] });
});

// 4. Bullet Points API
app.get("/api/bullets", (req, res) => {
  const db = readDb();
  res.json(db.bulletPoints);
});

app.put("/api/bullets", requireAdmin, (req, res) => {
  const { bullets } = req.body;
  if (!Array.isArray(bullets) || bullets.length === 0) {
    return res.status(400).json({ error: "সঠিক বুলেট পয়েন্ট তালিকা দিন।" });
  }
  const db = readDb();
  db.bulletPoints = bullets.map((b) => String(b).trim()).filter(Boolean);
  writeDb(db);
  res.json({ success: true, bulletPoints: db.bulletPoints });
});

// 4.1 Social Links API (Facebook & TikTok)
app.get("/api/socials", (req, res) => {
  const db = readDb();
  res.json(db.socialLinks || { facebook: "https://facebook.com", tiktok: "https://tiktok.com" });
});

app.put("/api/socials", requireAdmin, (req, res) => {
  const { facebook, tiktok } = req.body;
  const db = readDb();
  db.socialLinks = {
    facebook: facebook !== undefined ? String(facebook).trim() : (db.socialLinks?.facebook || ""),
    tiktok: tiktok !== undefined ? String(tiktok).trim() : (db.socialLinks?.tiktok || ""),
  };
  writeDb(db);
  res.json({ success: true, socialLinks: db.socialLinks });
});

// 5. Products API
app.get("/api/products", (req, res) => {
  const db = readDb();
  const includeTrash = req.query.trash === "true";
  const category = req.query.category as string | undefined;
  const search = req.query.search as string | undefined;

  let products = db.products.filter((p) => (includeTrash ? p.isDeleted : !p.isDeleted));

  if (category && category !== "all" && category !== "সব") {
    products = products.filter((p) => p.category === category);
  }

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const db = readDb();
  const product = db.products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "পণ্য পাওয়া যায়নি।" });
  }
  res.json(product);
});

app.post("/api/products", requireAdmin, (req, res) => {
  const db = readDb();
  const {
    name,
    description,
    category,
    oldPrice,
    offerPrice,
    images,
    colors,
    sizes,
    stock,
  } = req.body;

  if (!name || !offerPrice || !category) {
    return res.status(400).json({ error: "পণ্যের নাম, ক্যাটেগরি ও অফার মূল্য আবশ্যক।" });
  }

  const numOld = Number(oldPrice) || Number(offerPrice);
  const numOffer = Number(offerPrice);
  const discount = numOld > numOffer ? Math.round(((numOld - numOffer) / numOld) * 100) : 0;

  const newProduct: Product = {
    id: `sly-p-${Date.now()}`,
    name: String(name).trim(),
    description: String(description || "").trim(),
    category: category,
    oldPrice: numOld,
    offerPrice: numOffer,
    discount,
    images: Array.isArray(images) && images.length > 0 ? images : ["/src/assets/images/product_royal_panjabi_1795820113721.jpg"],
    colors: Array.isArray(colors) && colors.length > 0 ? colors : ["গোল্ডেন", "ক্রিম"],
    sizes: Array.isArray(sizes) && sizes.length > 0 ? sizes : ["M", "L", "XL", "XXL"],
    stock: Number(stock) || 10,
    inStock: (Number(stock) || 10) > 0,
    createdAt: new Date().toISOString(),
    isDeleted: false,
  };

  db.products.unshift(newProduct);
  writeDb(db);
  res.status(201).json({ success: true, product: newProduct });
});

app.put("/api/products/:id", requireAdmin, (req, res) => {
  const db = readDb();
  const index = db.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "পণ্য পাওয়া যায়নি।" });
  }

  const existing = db.products[index];
  const {
    name,
    description,
    category,
    oldPrice,
    offerPrice,
    images,
    colors,
    sizes,
    stock,
  } = req.body;

  const numOld = oldPrice !== undefined ? Number(oldPrice) : existing.oldPrice;
  const numOffer = offerPrice !== undefined ? Number(offerPrice) : existing.offerPrice;
  const discount = numOld > numOffer ? Math.round(((numOld - numOffer) / numOld) * 100) : 0;

  db.products[index] = {
    ...existing,
    name: name !== undefined ? String(name).trim() : existing.name,
    description: description !== undefined ? String(description).trim() : existing.description,
    category: category !== undefined ? category : existing.category,
    oldPrice: numOld,
    offerPrice: numOffer,
    discount,
    images: images !== undefined ? images : existing.images,
    colors: colors !== undefined ? colors : existing.colors,
    sizes: sizes !== undefined ? sizes : existing.sizes,
    stock: stock !== undefined ? Number(stock) : existing.stock,
    inStock: stock !== undefined ? Number(stock) > 0 : existing.inStock,
  };

  writeDb(db);
  res.json({ success: true, product: db.products[index] });
});

// Soft Delete Product (move to Trash)
app.delete("/api/products/:id", requireAdmin, (req, res) => {
  const db = readDb();
  const index = db.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "পণ্য পাওয়া যায়নি।" });
  }
  db.products[index].isDeleted = true;
  writeDb(db);
  res.json({ success: true, message: "পণ্য ট্র্যাশে স্থানান্তর করা হয়েছে।" });
});

// Restore Product from Trash
app.post("/api/products/:id/restore", requireAdmin, (req, res) => {
  const db = readDb();
  const index = db.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "পণ্য পাওয়া যায়নি।" });
  }
  db.products[index].isDeleted = false;
  writeDb(db);
  res.json({ success: true, message: "পণ্য সফলভাবে রিস্টোর করা হয়েছে।" });
});

// Permanent Delete Product
app.delete("/api/products/:id/permanent", requireAdmin, (req, res) => {
  const db = readDb();
  const index = db.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "পণ্য পাওয়া যায়নি।" });
  }
  db.products.splice(index, 1);
  writeDb(db);
  res.json({ success: true, message: "পণ্য স্থায়ীভাবে মুছে ফেলা হয়েছে।" });
});

// 6. Orders API (Customer Placing Order & Duplicate Prevention)
const recentOrderTracker = new Map<string, number>();

app.post("/api/orders", (req, res) => {
  const {
    customerName,
    phone,
    district,
    thana,
    address,
    productId,
    productName,
    productImage,
    selectedColor,
    selectedSize,
    quantity,
  } = req.body;

  // Validation
  if (!customerName || customerName.trim().length < 2) {
    return res.status(400).json({ error: "আপনার নাম সঠিকভাবে লিখুন।" });
  }
  if (!phone || phone.trim().length < 11) {
    return res.status(400).json({ error: "সঠিক ফোন নম্বর প্রদান করুন।" });
  }
  if (!district || !thana || !address) {
    return res.status(400).json({ error: "জেলা, থানা এবং সম্পূর্ণ ঠিকানা পূরণ করুন।" });
  }

  const safeQty = Math.max(1, Number(quantity) || 1);
  const db = readDb();
  const product = db.products.find((p) => p.id === productId);
  const unitPrice = product ? product.offerPrice : Number(req.body.productPrice) || 2000;

  // Delivery charge calculation: 70 for Dhaka, 130 outside
  const normalizedDistrict = district.trim().toLowerCase();
  const isDhaka = normalizedDistrict === "ঢাকা" || normalizedDistrict === "dhaka";
  const deliveryCharge = isDhaka ? 70 : 130;
  const totalAmount = unitPrice * safeQty + deliveryCharge;

  // Duplicate Order Prevention: same phone + same product within 20 seconds
  const orderFingerprint = `${phone.trim()}_${productId}_${totalAmount}`;
  const now = Date.now();
  const lastTime = recentOrderTracker.get(orderFingerprint);
  if (lastTime && now - lastTime < 20000) {
    return res.status(429).json({
      error: "এইমাত্র আপনার একটি অর্ডার গ্রহণ করা হয়েছে। অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন।",
    });
  }
  recentOrderTracker.set(orderFingerprint, now);

  const orderNum = `SLY-${1000 + db.orders.length + 1}`;
  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    orderNumber: orderNum,
    customerName: String(customerName).trim(),
    phone: String(phone).trim(),
    district: String(district).trim(),
    thana: String(thana).trim(),
    address: String(address).trim(),
    productId: productId || (product ? product.id : "sly-custom"),
    productName: productName || (product ? product.name : "প্রিমিয়াম ফ্যাশন পোশাক"),
    productImage: productImage || (product ? product.images[0] : "/src/assets/images/product_royal_panjabi_1795820113721.jpg"),
    selectedColor: selectedColor || "ডিফল্ট",
    selectedSize: selectedSize || "L",
    quantity: safeQty,
    productPrice: unitPrice,
    deliveryCharge,
    totalAmount,
    paymentMethod: "Cash on Delivery (ক্যাশ অন ডেলিভারি)",
    status: "নতুন অর্ডার",
    createdAt: new Date().toISOString(),
    isDeleted: false,
  };

  db.orders.unshift(newOrder);

  // Decrement stock if product exists
  if (product && product.stock > 0) {
    product.stock = Math.max(0, product.stock - safeQty);
    product.inStock = product.stock > 0;
  }

  writeDb(db);

  res.status(201).json({
    success: true,
    order: newOrder,
    message: "আপনার অর্ডার সফলভাবে সংরক্ষিত হয়েছে!",
  });
});

// Admin Get Orders
app.get("/api/orders", requireAdmin, (req, res) => {
  const db = readDb();
  const includeTrash = req.query.trash === "true";
  const orders = db.orders.filter((o) => (includeTrash ? o.isDeleted : !o.isDeleted));
  res.json(orders);
});

// Admin Update Order Status
app.put("/api/orders/:id/status", requireAdmin, (req, res) => {
  const { status } = req.body;
  const validStatuses = [
    "নতুন অর্ডার",
    "অর্ডার নিশ্চিত",
    "প্যাকেজ প্রস্তুত",
    "পাঠানো হয়েছে",
    "ডেলিভারি সম্পন্ন",
    "বাতিল",
  ];

  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ error: "অবৈধ অর্ডার স্ট্যাটাস।" });
  }

  const db = readDb();
  const order = db.orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "অর্ডার পাওয়া যায়নি।" });
  }

  order.status = status;
  writeDb(db);
  res.json({ success: true, order });
});

// Admin Delete Order (Soft delete to Trash)
app.delete("/api/orders/:id", requireAdmin, (req, res) => {
  const db = readDb();
  const order = db.orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "অর্ডার পাওয়া যায়নি।" });
  }
  order.isDeleted = true;
  writeDb(db);
  res.json({ success: true, message: "অর্ডার ট্র্যাশে স্থানান্তর করা হয়েছে।" });
});

// Admin Restore Order
app.post("/api/orders/:id/restore", requireAdmin, (req, res) => {
  const db = readDb();
  const order = db.orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "অর্ডার পাওয়া যায়নি।" });
  }
  order.isDeleted = false;
  writeDb(db);
  res.json({ success: true, message: "অর্ডার সফলভাবে রিস্টোর করা হয়েছে।" });
});

// Admin Permanent Delete Order
app.delete("/api/orders/:id/permanent", requireAdmin, (req, res) => {
  const db = readDb();
  const index = db.orders.findIndex((o) => o.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "অর্ডার পাওয়া যায়নি।" });
  }
  db.orders.splice(index, 1);
  writeDb(db);
  res.json({ success: true, message: "অর্ডার স্থায়ীভাবে মুছে ফেলা হয়েছে।" });
});

// Admin Restore All Trashed Orders
app.post("/api/orders/restore-all", requireAdmin, (req, res) => {
  const db = readDb();
  let count = 0;
  db.orders.forEach((o) => {
    if (o.isDeleted) {
      o.isDeleted = false;
      count++;
    }
  });
  writeDb(db);
  res.json({ success: true, message: `${count} টি অর্ডার রিস্টোর করা হয়েছে।` });
});

// 7. Trash Summary API
app.get("/api/admin/trash", requireAdmin, (req, res) => {
  const db = readDb();
  const trashedProducts = db.products.filter((p) => p.isDeleted);
  const trashedOrders = db.orders.filter((o) => o.isDeleted);
  res.json({
    products: trashedProducts,
    orders: trashedOrders,
  });
});

// 8. Admin Dashboard Statistics API
app.get("/api/admin/stats", requireAdmin, (req, res) => {
  const db = readDb();
  const activeProducts = db.products.filter((p) => !p.isDeleted);
  const activeOrders = db.orders.filter((o) => !o.isDeleted);

  const newOrders = activeOrders.filter((o) => o.status === "নতুন অর্ডার").length;
  const completedOrders = activeOrders.filter((o) => o.status === "ডেলিভারি সম্পন্ন").length;
  const cancelledOrders = activeOrders.filter((o) => o.status === "বাতিল").length;

  const totalSales = activeOrders
    .filter((o) => o.status !== "বাতিল")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const recentOrders = activeOrders.slice(0, 5);

  res.json({
    totalProducts: activeProducts.length,
    totalOrders: activeOrders.length,
    newOrders,
    completedOrders,
    cancelledOrders,
    totalSales,
    recentOrders,
  });
});

// 9. File Upload API for Product/Banner images
app.post("/api/upload", requireAdmin, (req, res) => {
  const { dataUrl, filename } = req.body;
  if (!dataUrl || !dataUrl.includes(";base64,")) {
    return res.status(400).json({ error: "সঠিক Base64 ইমেজ ডাটা প্রদান করুন।" });
  }

  try {
    const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: "অবৈধ ইমেজ ফরম্যাট।" });
    }

    const ext = matches[1].split("/")[1] || "jpg";
    const buffer = Buffer.from(matches[2], "base64");
    const safeName = filename
      ? `${filename.replace(/[^a-zA-Z0-9_-]/g, "_")}_${Date.now()}.${ext}`
      : `upload_${Date.now()}.${ext}`;

    const filePath = path.join(UPLOADS_DIR, safeName);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${safeName}`;
    res.json({ success: true, url: publicUrl });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "ইমেজ আপলোড ব্যর্থ হয়েছে।" });
  }
});

// ================= FRONTEND VITE INTEGRATION =================
async function startServer() {
  const isProduction = process.env.NODE_ENV === "production";

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`✨ SLY SHOP Fullstack Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();

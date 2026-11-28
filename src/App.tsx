import React, { useState, useEffect } from "react";
import { Header } from "./components/Header.tsx";
import { HeroBanner } from "./components/HeroBanner.tsx";
import { CategorySection } from "./components/CategorySection.tsx";
import { BulletPointsSection } from "./components/BulletPointsSection.tsx";
import { ProductCard } from "./components/ProductCard.tsx";
import { ProductDetailModal } from "./components/ProductDetailModal.tsx";
import { OrderModal } from "./components/OrderModal.tsx";
import { GiftSection } from "./components/GiftSection.tsx";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp.tsx";
import { Footer } from "./components/Footer.tsx";
import { AdminPanel } from "./components/AdminPanel.tsx";
import { Product, Order, BannerConfig, CategoryCard, SocialLinks } from "./types/index.ts";
import { Sparkles, ShoppingBag, Search, Frown } from "lucide-react";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [banner, setBanner] = useState<BannerConfig>({
    id: "b-1",
    heading: "The Royal Elegance — Winter Collection 2026",
    description: "আভিজাত্য ও আধুনিক ফ্যাশনের অনন্য সমন্বয়। সারা বাংলাদেশে নির্ভরযোগ্য ক্যাশ অন ডেলিভারি সুবিধা।",
    buttonText: "কালেকশন দেখুন",
    imageUrl: "/src/assets/images/banner_fashion_hero_1795820110676.jpg",
    badge: "SLY SHOP LUXURY EDITION",
    isDeleted: false,
  });
  const [categories, setCategories] = useState<CategoryCard[]>([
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
  ]);
  const [bulletPoints, setBulletPoints] = useState<string[]>([
    "নতুন নতুন Fashion Collection",
    "সারা বাংলাদেশে Home Delivery",
    "Cash on Delivery সুবিধা",
    "Gift দিতে WhatsApp-এ যোগাযোগ করুন",
    "উন্নত Quality ও সাশ্রয়ী দাম",
  ]);
  const [socialLinks, setSocialLinks] = useState<SocialLinks>({
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  });

  // Filtering & Search
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orderProduct, setOrderProduct] = useState<{
    product: Product;
    color?: string;
    size?: string;
  } | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Fetch initial data
  const fetchData = async () => {
    try {
      setLoadingProducts(true);
      const [prodRes, bannerRes, catRes, bulletsRes, socialsRes] = await Promise.all([
        fetch("/api/products"),
        fetch("/api/banner"),
        fetch("/api/categories"),
        fetch("/api/bullets"),
        fetch("/api/socials"),
      ]);

      if (prodRes.ok) {
        const prodData = await prodRes.json();
        setProducts(prodData);
      }
      if (bannerRes.ok) {
        setBanner(await bannerRes.json());
      }
      if (catRes.ok) {
        setCategories(await catRes.json());
      }
      if (bulletsRes.ok) {
        setBulletPoints(await bulletsRes.json());
      }
      if (socialsRes && socialsRes.ok) {
        setSocialLinks(await socialsRes.json());
      }
    } catch (err) {
      console.error("Failed to load store data:", err);
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Check URL params for direct product sharing (?product=<id>)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedProductId = params.get("product");
    if (sharedProductId) {
      fetch(`/api/products/${sharedProductId}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((p) => {
          if (p) {
            setSelectedProduct(p);
          }
        })
        .catch(() => {});
    }
  }, []);

  // Filter products based on Category and Search
  const filteredProducts = products.filter((p) => {
    const matchesCat =
      selectedCategory === "all" || p.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);

    return matchesCat && matchesQuery;
  });

  const handleScrollToProducts = () => {
    const el = document.getElementById("product-collection-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenGiftSection = () => {
    const el = document.getElementById("gift-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleShareProduct = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}?product=${product.id}`;
    if (navigator.share) {
      navigator.share({
        title: `${product.name} | SLY SHOP`,
        text: `SLY SHOP এর এই চমৎকার কালেকশনটি দেখুন: ${product.name}`,
        url,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      alert("প্রোডাক্ট লিংক কপি করা হয়েছে!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A1412]">
      {/* 1. Header with brand wordmark, search, category filter, WhatsApp and 3-dot Admin menu */}
      <Header
        onOpenAdmin={() => setIsAdminOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onOpenGift={handleOpenGiftSection}
        onOpenDeliveryInfo={() => {
          window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
        }}
      />

      {/* Main Homepage Flow (Strictly ordered per user instructions) */}
      <main className="flex-1">
        {/* HOMEPAGE STEP 1: LARGE WIDE FASHION BANNER */}
        <HeroBanner banner={banner} onExploreClick={handleScrollToProducts} />

        {/* HOMEPAGE STEP 2: THREE CATEGORY CARDS (ছেলেদের, মেয়েদের, বাচ্চাদের) */}
        <CategorySection
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={(catName) => {
            setSelectedCategory(catName);
            handleScrollToProducts();
          }}
        />

        {/* HOMEPAGE STEP 3: BULLET POINT INFORMATION (5 distinct bullet lines) */}
        <BulletPointsSection bulletPoints={bulletPoints} />

        {/* HOMEPAGE STEP 4: RESPONSIVE PRODUCT COLLECTION GRID */}
        <section
          id="product-collection-section"
          className="w-full py-6 md:py-10 px-3 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto">
            {/* Section Header with Category Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-3 border-b border-[#EAE1D0] gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] uppercase tracking-widest text-[#8C6D28] font-bold">
                    EXCLUSIVE COLLECTION
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8C6D28]"></span>
                  <span className="text-xs text-stone-500">
                    {filteredProducts.length} টি পণ্য পাওয়া গেছে
                  </span>
                </div>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-bold text-[#2C2117]">
                  {selectedCategory === "all" ? "সকল কালেকশন" : `${selectedCategory} কালেকশন`}
                </h2>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {[
                  { label: "সব কালেকশন", value: "all" },
                  { label: "ছেলেদের", value: "ছেলেদের" },
                  { label: "মেয়েদের", value: "মেয়েদের" },
                  { label: "বাচ্চাদের", value: "বাচ্চাদের" },
                ].map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setSelectedCategory(tab.value)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
                      selectedCategory === tab.value
                        ? "bg-[#2C2117] text-white shadow-xs"
                        : "bg-[#F3ECE0] text-[#4A3B2C] hover:bg-[#EAE0D0]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Strict Responsive Grid:
                - Mobile: EXACTLY 2 products (grid-cols-2)
                - Tablet: 2 or 3 products (sm:grid-cols-2 md:grid-cols-3)
                - Desktop: EXACTLY 4 products (lg:grid-cols-4)
            */}
            {loadingProducts ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <div
                    key={n}
                    className="bg-white rounded-2xl p-4 border border-[#EBE3D3] animate-pulse space-y-3"
                  >
                    <div className="aspect-[4/5] bg-stone-200 rounded-xl" />
                    <div className="h-4 bg-stone-200 rounded-md w-3/4" />
                    <div className="h-4 bg-stone-200 rounded-md w-1/2" />
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-[#FAF7F2] rounded-3xl border border-[#E9DFCA] p-8">
                <Frown className="w-12 h-12 text-[#8C6D28] mx-auto mb-3 opacity-60" />
                <h3 className="font-serif-luxury text-xl font-bold text-[#2C2117] mb-1">
                  কোনো পণ্য পাওয়া যায়নি
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto mb-4">
                  আপনার অনুসন্ধান বা নির্বাচিত ক্যাটেগরিতে এই মুহূর্তে কোনো পণ্য পাওয়া যায়নি।
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="px-5 py-2.5 bg-[#2C2117] text-white text-xs font-bold rounded-full hover:bg-[#433324] transition-all"
                >
                  সব পণ্য দেখুন
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onSelectProduct={(p) => setSelectedProduct(p)}
                    onOrderNow={(p) =>
                      setOrderProduct({
                        product: p,
                        color: p.colors?.[0] || "ডিফল্ট",
                        size: p.sizes?.[0] || "L",
                      })
                    }
                    onShare={handleShareProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* HOMEPAGE STEP 5: GIFT SERVICE SECTION */}
        <GiftSection />
      </main>

      {/* Floating WhatsApp Contact */}
      <FloatingWhatsApp />

      {/* Footer & Business Information */}
      <Footer socialLinks={socialLinks} />

      {/* Product Detail Modal (Image gallery, zoom, size/color, share links) */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onOrderNow={(prod, color, size) => {
            setSelectedProduct(null);
            setOrderProduct({
              product: prod,
              color,
              size,
            });
          }}
        />
      )}

      {/* Order Modal (64 districts, thanas, dynamic delivery fee 70/130, COD, WhatsApp confirm) */}
      {orderProduct && (
        <OrderModal
          product={orderProduct.product}
          initialColor={orderProduct.color}
          initialSize={orderProduct.size}
          onClose={() => setOrderProduct(null)}
          onOrderSuccess={(ord) => {
            fetchData();
          }}
        />
      )}

      {/* Admin Panel Modal (Secure with password @ABDULLAH_01343030051) */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onRefreshData={fetchData}
        banner={banner}
        categories={categories}
        bulletPoints={bulletPoints}
      />
    </div>
  );
}

import React, { useState } from "react";
import {
  ShoppingBag,
  Search,
  MoreVertical,
  ShieldCheck,
  Phone,
  Gift,
  Truck,
  Menu,
  X,
} from "lucide-react";

interface HeaderProps {
  onOpenAdmin: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onOpenGift: () => void;
  onOpenDeliveryInfo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAdmin,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onOpenGift,
  onOpenDeliveryInfo,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAE3D2] shadow-xs">
      {/* Top micro announcement bar */}
      <div className="bg-[#2C2117] text-[#FAF8F5] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
            <span>সারা বাংলাদেশে হোম ডেলিভারি ও ক্যাশ অন ডেলিভারি</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href="https://wa.me/8801343030051"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#D4AF37]" />
              <span>01343030051</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setSelectedCategory("all");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-left group"
          >
            <span className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-wider text-[#2C2117] group-hover:text-[#8C6D28] transition-colors">
              SLY SHOP
            </span>
            <span className="block text-[9px] uppercase tracking-[0.25em] text-[#8C6D28] font-semibold -mt-1">
              Luxury Fashion
            </span>
          </button>
        </div>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="পণ্যের নাম বা ক্যাটেগরি দিয়ে খুঁজুন..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FAF8F5] border border-[#E2D8C3] rounded-full focus:outline-hidden focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-[#1A1412] placeholder-stone-400 transition-all"
            />
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#8C6D28]" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-2.5 text-xs text-stone-400 hover:text-stone-700"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Mobile Search Toggle */}
          <button
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className="p-2 text-[#2C2117] hover:text-[#8C6D28] md:hidden"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Category Quick Filter */}
          <div className="hidden lg:flex items-center gap-1 bg-[#F5EFE6] p-1 rounded-full text-xs font-medium">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1 rounded-full transition-all ${
                selectedCategory === "all"
                  ? "bg-[#2C2117] text-white shadow-xs"
                  : "text-[#4A3B2C] hover:text-[#1A1412]"
              }`}
            >
              সব পণ্য
            </button>
            <button
              onClick={() => setSelectedCategory("ছেলেদের")}
              className={`px-3 py-1 rounded-full transition-all ${
                selectedCategory === "ছেলেদের"
                  ? "bg-[#2C2117] text-white shadow-xs"
                  : "text-[#4A3B2C] hover:text-[#1A1412]"
              }`}
            >
              ছেলেদের
            </button>
            <button
              onClick={() => setSelectedCategory("মেয়েদের")}
              className={`px-3 py-1 rounded-full transition-all ${
                selectedCategory === "মেয়েদের"
                  ? "bg-[#2C2117] text-white shadow-xs"
                  : "text-[#4A3B2C] hover:text-[#1A1412]"
              }`}
            >
              মেয়েদের
            </button>
            <button
              onClick={() => setSelectedCategory("বাচ্চাদের")}
              className={`px-3 py-1 rounded-full transition-all ${
                selectedCategory === "বাচ্চাদের"
                  ? "bg-[#2C2117] text-white shadow-xs"
                  : "text-[#4A3B2C] hover:text-[#1A1412]"
              }`}
            >
              বাচ্চাদের
            </button>
          </div>

          {/* Gift Service Button */}
          <button
            onClick={onOpenGift}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#8C6D28] bg-[#FAF4E6] border border-[#E9DFCA] rounded-full hover:bg-[#F3E8CE] transition-colors"
          >
            <Gift className="w-3.5 h-3.5 text-[#8C6D28]" />
            <span>গিফট করুন 🎁</span>
          </button>

          {/* 3-Dot More Menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-full hover:bg-[#F5EFE6] text-[#2C2117] transition-colors"
              aria-label="Menu"
            >
              <MoreVertical className="w-5 h-5" />
            </button>

            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-[#EAE3D2] py-2 z-40 text-sm animate-in fade-in zoom-in-95 duration-150">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenAdmin();
                    }}
                    className="w-full text-left px-4 py-2.5 flex items-center gap-3 text-[#2C2117] hover:bg-[#FAF6EE] font-medium transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                    <span>এডমিন প্যানেল (Admin)</span>
                  </button>

                  <div className="my-1 border-t border-[#F0EAE0]" />

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenGift();
                    }}
                    className="w-full text-left px-4 py-2 flex items-center gap-3 text-stone-700 hover:bg-[#FAF6EE] transition-colors"
                  >
                    <Gift className="w-4 h-4 text-[#8C6D28]" />
                    <span>গিফট সার্ভিস</span>
                  </button>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenDeliveryInfo();
                    }}
                    className="w-full text-left px-4 py-2 flex items-center gap-3 text-stone-700 hover:bg-[#FAF6EE] transition-colors"
                  >
                    <Truck className="w-4 h-4 text-[#8C6D28]" />
                    <span>ডেলিভারি তথ্য</span>
                  </button>

                  <a
                    href="https://wa.me/8801343030051"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-left px-4 py-2 flex items-center gap-3 text-emerald-700 hover:bg-emerald-50 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp যোগাযোগ</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Row (if toggled) */}
      {mobileSearchOpen && (
        <div className="px-4 py-2 bg-[#FAF8F5] border-t border-[#EAE3D2] md:hidden">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="পণ্যের নাম বা ক্যাটেগরি দিয়ে খুঁজুন..."
              className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-[#E2D8C3] rounded-lg text-[#1A1412] placeholder-stone-400 focus:outline-hidden focus:border-[#C5A059]"
              autoFocus
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#8C6D28]" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-xs text-stone-400"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

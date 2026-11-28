import React, { useState } from "react";
import {
  X,
  ShoppingBag,
  Share2,
  Copy,
  Check,
  ZoomIn,
  CheckCircle2,
  Phone,
  ChevronLeft,
  ChevronRight,
  Package,
} from "lucide-react";
import { Product } from "../types/index.ts";
import { formatPrice } from "../utils/orderCalculation.ts";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onOrderNow: (product: Product, selectedColor: string, selectedSize: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOrderNow,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors && product.colors.length > 0 ? product.colors[0] : ""
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : "L"
  );
  const [isZoomed, setIsZoomed] = useState(false);
  const [copied, setCopied] = useState(false);

  // Generate shareable URL
  const productShareUrl = `${window.location.origin}${window.location.pathname}?product=${product.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(productShareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `🛍️ SLY SHOP-এর এই চমৎকার কালেকশনটি দেখুন: ${product.name}\nদাম: ${formatPrice(product.offerPrice)}\nলিংক: ${productShareUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  const handleFacebookShare = () => {
    const url = encodeURIComponent(productShareUrl);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-4xl bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden z-10 border border-[#E9DFCA] my-auto">
        {/* Modal Header Bar with Close */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#F0E8DC] bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wider text-[#8C6D28] font-semibold">
              {product.category}
            </span>
            <span className="text-stone-300">|</span>
            <span className="text-xs text-stone-500">পণ্য কোড: #{product.id.slice(-6)}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[82vh] overflow-y-auto">
          {/* Left Column: Gallery & Zoom */}
          <div className="md:col-span-6 p-4 sm:p-6 bg-[#FAF7F2] border-r border-[#EFE7D8] flex flex-col items-center">
            {/* Main Preview Image */}
            <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-white shadow-sm border border-[#E6DCBF] group">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-top sm:object-center transition-all duration-300 cursor-zoom-in"
                onClick={() => setIsZoomed(true)}
                referrerPolicy="no-referrer"
              />

              {/* Zoom Button Trigger */}
              <button
                onClick={() => setIsZoomed(true)}
                className="absolute bottom-3 right-3 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full backdrop-blur-xs text-xs flex items-center gap-1 shadow-md transition-all"
                title="বড় করে দেখুন (Zoom)"
              >
                <ZoomIn className="w-4 h-4" />
                <span className="text-[11px] font-medium pr-1">জুম</span>
              </button>

              {/* Discount Tag */}
              {product.discount > 0 && (
                <div className="absolute top-3 left-3 bg-[#2C2117] text-[#FAF8F5] text-xs font-bold px-2.5 py-1 rounded-md shadow-sm border border-[#C5A059]/40">
                  {product.discount}% ছাড়
                </div>
              )}

              {/* Prev / Next controls */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIndex((prev) =>
                        prev === 0 ? product.images.length - 1 : prev - 1
                      );
                    }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-stone-800 flex items-center justify-center shadow-md transition-all"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIndex((prev) =>
                        prev === product.images.length - 1 ? 0 : prev + 1
                      );
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-stone-800 flex items-center justify-center shadow-md transition-all"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails Gallery */}
            <div className="flex items-center gap-2.5 mt-3 overflow-x-auto w-full py-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-16 h-20 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx
                      ? "border-[#8C6D28] ring-2 ring-[#C5A059]/30 scale-102"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="md:col-span-6 p-5 sm:p-6 md:p-8 flex flex-col justify-between">
            <div>
              {/* Product Title */}
              <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1A1412] leading-tight mb-2">
                {product.name}
              </h1>

              {/* Price & Stock status */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl sm:text-3xl font-bold text-[#8C6D28] tabular-nums">
                  {formatPrice(product.offerPrice)}
                </span>
                {product.oldPrice > product.offerPrice && (
                  <span className="text-base text-stone-400 line-through tabular-nums">
                    {formatPrice(product.oldPrice)}
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                    {product.discount}% সেভ
                  </span>
                )}
              </div>

              {/* Stock Notice */}
              <div className="flex items-center gap-2 mb-5 text-xs text-stone-600">
                <Package className="w-4 h-4 text-[#8C6D28]" />
                <span>
                  স্টক অবস্থা:{" "}
                  <strong className="text-stone-900">
                    {product.stock > 0 ? `${product.stock} টি অবশিষ্ট আছে` : "স্টক শেষ"}
                  </strong>
                </span>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                  পণ্যের বিবরণ
                </h4>
                <p className="text-sm text-stone-700 leading-relaxed font-normal bg-[#FAF8F5] p-3 rounded-xl border border-[#EFE8DC]">
                  {product.description}
                </p>
              </div>

              {/* Color Selection (Label: রং) */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                      রং নির্বাচন: <span className="text-[#8C6D28] font-bold">{selectedColor}</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedColor(c)}
                        className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                          selectedColor === c
                            ? "bg-[#2C2117] text-white border-[#2C2117] shadow-xs"
                            : "bg-white text-stone-700 border-stone-200 hover:border-stone-400"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection (Label: সাইজ) */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                      সাইজ নির্বাচন: <span className="text-[#8C6D28] font-bold">{selectedSize}</span>
                    </span>
                    <span className="text-[11px] text-stone-500">M, L, XL, XXL সাইজ উপলব্ধ</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        className={`w-11 h-10 rounded-lg text-xs font-bold border transition-all flex items-center justify-center ${
                          selectedSize === s
                            ? "bg-[#8C6D28] text-white border-[#8C6D28] shadow-xs"
                            : "bg-white text-stone-700 border-stone-200 hover:border-[#8C6D28]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions & Product Share Section */}
            <div className="pt-4 border-t border-[#EFE7D8]">
              {/* Primary Buy CTA */}
              <button
                onClick={() => onOrderNow(product, selectedColor, selectedSize)}
                className="w-full py-3.5 px-6 bg-[#8C6D28] hover:bg-[#73581E] text-white text-base font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>অর্ডার করুন (Order Now)</span>
              </button>

              {/* Share Product System */}
              <div className="mt-4 pt-4 border-t border-[#F2ECE1]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-stone-600 flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5 text-[#8C6D28]" />
                    <span>শেয়ার করুন (Share Product):</span>
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="py-2 px-2 text-xs font-semibold bg-[#F5EFE6] hover:bg-[#ECE4D8] text-[#2C2117] rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">কপি হয়েছে!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#8C6D28]" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleWhatsAppShare}
                    className="py-2 px-2 text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-emerald-200"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    onClick={handleFacebookShare}
                    className="py-2 px-2 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-blue-200"
                  >
                    <span>Facebook</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-in fade-in"
          onClick={() => setIsZoomed(false)}
        >
          <button
            onClick={() => setIsZoomed(false)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-black transition-colors"
            aria-label="Close Zoom"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={product.images[activeImageIndex] || product.images[0]}
            alt={product.name}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </div>
  );
};

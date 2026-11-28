import React from "react";
import { ShoppingBag, Eye, Share2 } from "lucide-react";
import { Product } from "../types/index.ts";
import { formatPrice } from "../utils/orderCalculation.ts";

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onOrderNow: (product: Product) => void;
  onShare: (product: Product, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onOrderNow,
  onShare,
}) => {
  return (
    <div className="group flex flex-col bg-white rounded-xl sm:rounded-2xl border border-[#EBE3D3] hover:border-[#D5C29D] shadow-2xs hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Product Image Area */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#FAF7F2] cursor-pointer"
        onClick={() => onSelectProduct(product)}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-top sm:object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-2.5 left-2.5 bg-[#2C2117] text-[#FAF8F5] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md shadow-sm border border-[#C5A059]/40">
            {product.discount}% ছাড়
          </div>
        )}

        {/* Share Button on Top Right */}
        <button
          onClick={(e) => onShare(product, e)}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-stone-700 hover:text-[#8C6D28] shadow-sm flex items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 backdrop-blur-xs"
          title="শেয়ার করুন"
          aria-label="Share product"
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>

        {/* Category tag */}
        <div className="absolute bottom-2.5 left-2.5">
          <span className="text-[10px] font-semibold text-[#2C2117] bg-white/90 px-2 py-0.5 rounded-sm backdrop-blur-xs shadow-2xs">
            {product.category}
          </span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Product Name */}
          <h3
            onClick={() => onSelectProduct(product)}
            className="font-medium text-xs sm:text-sm text-[#1A1412] line-clamp-2 hover:text-[#8C6D28] cursor-pointer transition-colors leading-snug min-h-[2.5rem]"
          >
            {product.name}
          </h3>

          {/* Pricing Row */}
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-sm sm:text-base md:text-lg font-bold text-[#8C6D28] tabular-nums">
              {formatPrice(product.offerPrice)}
            </span>
            {product.oldPrice > product.offerPrice && (
              <span className="text-[11px] sm:text-xs text-stone-400 line-through tabular-nums">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-3 pt-3 border-t border-[#F2ECE1] grid grid-cols-2 gap-1.5 sm:gap-2">
          {/* Product Details Button */}
          <button
            onClick={() => onSelectProduct(product)}
            className="flex items-center justify-center gap-1 py-2 px-2 text-[11px] sm:text-xs font-semibold text-[#4A3B2C] bg-[#FAF7F2] hover:bg-[#F2EAE0] rounded-lg transition-colors border border-[#E9DFCA]"
          >
            <Eye className="w-3.5 h-3.5 text-[#8C6D28]" />
            <span>বিস্তারিত</span>
          </button>

          {/* অর্ডার করুন Button */}
          <button
            onClick={() => onOrderNow(product)}
            className="flex items-center justify-center gap-1 py-2 px-2 text-[11px] sm:text-xs font-bold text-white bg-[#8C6D28] hover:bg-[#73581E] rounded-lg shadow-2xs hover:shadow-sm transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>অর্ডার করুন</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { CategoryCard } from "../types/index.ts";

interface CategorySectionProps {
  categories: CategoryCard[];
  selectedCategory: string;
  onSelectCategory: (categoryName: string) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <section className="w-full py-2.5 sm:py-3.5 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Compact, elegant horizontal category selector: [ছেলেদের] [মেয়েদের] [বাচ্চাদের] */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-3xl mx-auto">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.name;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (isSelected) {
                    onSelectCategory("all");
                  } else {
                    onSelectCategory(cat.name);
                  }
                }}
                className={`relative flex items-center justify-center gap-2 sm:gap-3 py-2.5 sm:py-3 px-2 sm:px-4 rounded-xl sm:rounded-2xl border transition-all duration-200 transform active:scale-95 shadow-2xs ${
                  isSelected
                    ? "bg-[#2C2117] text-[#FAF8F5] border-[#C5A059] shadow-md ring-2 ring-[#C5A059]/40"
                    : "bg-white text-[#2C2117] border-[#E5DAC6] hover:border-[#C5A059] hover:bg-[#FAF6EE]"
                }`}
                title={`${cat.name} কালেকশন`}
              >
                {/* Compact Circular Thumbnail */}
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full overflow-hidden shrink-0 border border-[#D5C29D]/60">
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Category Bengali Label */}
                <span className="font-serif-luxury text-sm sm:text-lg font-bold tracking-wide truncate">
                  {cat.name}
                </span>

                {/* Selected Dot Indicator */}
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

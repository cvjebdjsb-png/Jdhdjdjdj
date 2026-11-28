import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { BannerConfig } from "../types/index.ts";

interface HeroBannerProps {
  banner: BannerConfig;
  onExploreClick: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ banner, onExploreClick }) => {
  return (
    <section className="w-full py-4 md:py-6 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-[#F6F1E7] border border-[#E7DDCA] shadow-sm">
          {/* Subtle background golden pattern accents */}
          <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#FAF6EE] rounded-full filter blur-3xl opacity-60 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-h-[340px] md:min-h-[420px] max-h-[560px]">
            {/* Left Content Column */}
            <div className="md:col-span-7 flex flex-col justify-center p-6 sm:p-8 md:p-12 z-10">
              {/* Luxury Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-[#E2D8C3] rounded-full text-[11px] font-semibold text-[#8C6D28] tracking-widest uppercase mb-4 self-start shadow-2xs backdrop-blur-xs">
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                <span>{banner.badge || "SLY SHOP LUXURY EDITION"}</span>
              </div>

              {/* Banner Heading */}
              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#2C2117] leading-[1.15] mb-3">
                {banner.heading}
              </h1>

              {/* Banner Description */}
              <p className="text-sm sm:text-base text-[#5A4B3C] max-w-xl mb-6 font-normal leading-relaxed">
                {banner.description}
              </p>

              {/* Action Button */}
              <div className="flex items-center gap-4">
                <button
                  onClick={onExploreClick}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#2C2117] hover:bg-[#433324] text-[#FAF8F5] text-sm font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-200 group"
                >
                  <span>{banner.buttonText || "কালেকশন দেখুন"}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="hidden sm:flex items-center gap-2 text-xs text-[#7A6956]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8C6D28]"></span>
                  <span>১০০% খাঁটি কোয়ালিটি</span>
                </div>
              </div>
            </div>

            {/* Right Fashion Model Image Column */}
            <div className="md:col-span-5 relative min-h-[240px] md:min-h-full overflow-hidden">
              <img
                src={banner.imageUrl}
                alt={banner.heading}
                className="w-full h-full object-cover object-top md:object-center transition-transform duration-700 hover:scale-105"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F6F1E7]/80 via-transparent to-transparent md:hidden" />
              <div className="hidden md:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F6F1E7] to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

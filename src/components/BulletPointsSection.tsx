import React from "react";
import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

interface BulletPointsSectionProps {
  bulletPoints: string[];
}

export const BulletPointsSection: React.FC<BulletPointsSectionProps> = ({ bulletPoints }) => {
  return (
    <section className="w-full py-3 md:py-5 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#FAF7F2] border border-[#E9DFCA] rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xs">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#EDE4D2]">
            <div className="p-1.5 rounded-lg bg-[#FAF0D7] text-[#8C6D28]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-lg sm:text-xl font-bold text-[#2C2117]">
                কেন SLY SHOP থেকে কেনাকাটা করবেন?
              </h3>
              <p className="text-xs text-[#7A6956]">আমাদের প্রিমিয়াম সেবার প্রতিশ্রুতি</p>
            </div>
          </div>

          {/* Bullet Points on separate lines as explicitly required */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {bulletPoints.map((text, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/70 border border-[#ECE2D0] hover:bg-white hover:border-[#D9C8A8] transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-[#FAF3E1] flex items-center justify-center shrink-0 text-[#8C6D28]">
                  <CheckCircle2 className="w-4 h-4 text-[#8C6D28]" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#2C2117] leading-snug">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

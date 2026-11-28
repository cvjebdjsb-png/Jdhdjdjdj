import React from "react";
import { Gift, Phone, Sparkles, Heart } from "lucide-react";

export const GiftSection: React.FC = () => {
  return (
    <section id="gift-section" className="w-full py-6 md:py-10 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-r from-[#2C2117] via-[#3D2F22] to-[#2C2117] text-white p-6 sm:p-10 md:p-14 border border-[#524131] shadow-xl">
          {/* Subtle gold glow background */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            {/* Gift icon with sparkles */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#E6CD8F] mb-4">
              <Gift className="w-8 h-8" />
            </div>

            {/* Heading exact as requested */}
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
              Gift Someone Special 🎁
            </h2>

            {/* Description exact as requested */}
            <p className="text-base sm:text-lg text-[#E6DCBF] max-w-xl mx-auto mb-6 leading-relaxed">
              কাউকে Gift দিতে চান? প্রিয়জনকে সারপ্রাইজ দিতে আমাদের WhatsApp-এ যোগাযোগ করুন।
            </p>

            {/* WhatsApp Contact Action Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://wa.me/8801343030051"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#8C6D28] hover:bg-[#A9833D] text-white font-bold text-sm sm:text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                <Phone className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                <span>WhatsApp: 01343030051</span>
              </a>
            </div>

            <p className="text-xs text-white/60 mt-4 flex items-center justify-center gap-1">
              <Heart className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>আমরা স্পেশাল গিফট প্যাকেজিং ও পার্সোনালাইজড মেসেজ কার্ড ডেলিভারি করি</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from "react";
import { Phone, MapPin, Truck, ShieldCheck, Mail, X } from "lucide-react";

interface FooterProps {
  socialLinks?: {
    facebook: string;
    tiktok: string;
  };
}

export const Footer: React.FC<FooterProps> = ({ socialLinks }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const fbUrl = socialLinks?.facebook || "https://facebook.com";
  const ttUrl = socialLinks?.tiktok || "https://tiktok.com";

  const modalContents: Record<string, { title: string; content: string[] }> = {
    delivery: {
      title: "ডেলিভারি সংক্রান্ত তথ্যাবলী (Delivery Information)",
      content: [
        "সারা বাংলাদেশের ৬৪টি জেলাতেই আমাদের নির্ভরযোগ্য হোম ডেলিভারি সুবিধা রয়েছে।",
        "ঢাকার ভেতরে ডেলিভারি চার্জ মাত্র ৭০ টাকা। ডেলিভারি সময়: ২৪-৪৮ ঘণ্টার মধ্যে।",
        "ঢাকার বাইরে যেকোনো জেলা/উপজেলায় ডেলিভারি চার্জ ১৩০ টাকা। ডেলিভারি সময়: ২-৪ কার্যদিবস।",
        "ক্যাশ অন ডেলিভারি (Cash on Delivery) সুবিধা: পণ্য হাতে পেয়ে ডেলিভারিম্যানের সামনে চেক করে মূল্য পরিশোধ করতে পারবেন।",
      ],
    },
    return: {
      title: "রিটার্ন ও এক্সচেঞ্জ পলিসি (Return Policy)",
      content: [
        "ডেলিভারিম্যানের উপস্থিতিতে পণ্য চেক করে গ্রহণ করুন।",
        "সাইজ বা কালার পরিবর্তন করার প্রয়োজন হলে ডেলিভারির ৩ দিনের মধ্যে আমাদের WhatsApp (01343030051) নম্বরে যোগাযোগ করুন।",
        "পণ্যে কোনো ত্রুটি বা ভুল সাইজ গেলে আমরা সম্পূর্ণ ফ্রিতে এক্সচেঞ্জ করে দেব।",
        "পণ্যটি অবশ্যই ব্যবহারহীন এবং মূল ট্যাগসহ থাকতে হবে।",
      ],
    },
    privacy: {
      title: "প্রাইভেসি পলিসি (Privacy Policy)",
      content: [
        "SLY SHOP গ্রাহকের ব্যক্তিগত তথ্যের সম্পূর্ণ নিরাপত্তা ও গোপনীয়তা বজায় রাখে।",
        "আপনার নাম, ফোন নম্বর ও ঠিকানা শুধুমাত্র আপনার অর্ডারকৃত পণ্য আপনার কাছে পৌঁছে দেওয়ার কাজে ব্যবহার করা হয়।",
        "কোনো তৃতীয় পক্ষের কাছে গ্রাহকের তথ্য বিক্রি বা হস্তান্তর করা হয় না।",
      ],
    },
    terms: {
      title: "শর্তাবলী (Terms & Conditions)",
      content: [
        "অর্ডার করার সময় সঠিক নাম, ফোন নম্বর ও বিস্তারিত ঠিকানা প্রদান করুন।",
        "অর্ডার নিশ্চিত করার পর কাস্টমার সাপোর্ট টিম থেকে ফোন বা WhatsApp-এ যোগাযোগ করা হতে পারে।",
        "কোনো কারণে অর্ডার বাতিল করতে চাইলে পার্সেল ডিসপ্যাচ হওয়ার পূর্বে আমাদের জানান।",
      ],
    },
    about: {
      title: "SLY SHOP সম্পর্কে (About SLY SHOP)",
      content: [
        "SLY SHOP বাংলাদেশের একটি উদীয়মান প্রিমিয়াম লাক্সারি ফ্যাশন ব্র্যান্ড।",
        "আমরা আধুনিক ট্রেন্ড এবং ঐতিহ্যের অপূর্ব সমন্বয়ে তৈরি প্রিমিয়াম পাঞ্জাবি, শাড়ি, পার্টি ওয়্যার ও বাচ্চাদের পোশাক সরবরাহ করে থাকি।",
        "প্রধান কার্যালয়: সিলেট, মৌলভীবাজার, জুড়ী।",
        "গ্রাহক সন্তুষ্টি ও সর্বোচ্চ গুণগত মান বজায় রাখাই আমাদের মূল লক্ষ্য।",
      ],
    },
  };

  return (
    <footer className="bg-[#1F1710] text-[#E8DFD1] pt-12 pb-8 border-t border-[#3B2D21]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Brand & About */}
          <div>
            <h3 className="font-serif-luxury text-2xl font-bold text-white tracking-wider mb-2">
              SLY SHOP
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-semibold mb-3">
              Luxury Fashion
            </p>
            <p className="text-xs text-[#BFB3A2] leading-relaxed mb-4">
              অভিজাত ফ্যাশন, সেরা ফেব্রিক এবং মনকাড়া ডিজাইনের অনন্য সমাহার। সারা বাংলাদেশে বিশ্বস্ততার সাথে হোম ডেলিভারি ও ক্যাশ অন ডেলিভারি।
            </p>
            <button
              onClick={() => setActiveModal("about")}
              className="text-xs font-semibold text-[#D4AF37] hover:underline"
            >
              আমাদের সম্পর্কে বিস্তারিত পড়ুন →
            </button>
          </div>

          {/* Col 2: Quick Links & Policies */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-[#3B2D21] pb-2">
              প্রয়োজনীয় লিংক
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setActiveModal("delivery")}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  ডেলিভারি তথ্য (Delivery Information)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveModal("return")}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  রিটার্ন পলিসি (Return Policy)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveModal("privacy")}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  প্রাইভেসি পলিসি (Privacy Policy)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveModal("terms")}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  শর্তাবলী (Terms & Conditions)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Delivery & Payment Details */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-[#3B2D21] pb-2">
              ডেলিভারি ও পেমেন্ট
            </h4>
            <div className="space-y-2.5 text-xs text-[#BFB3A2]">
              <div className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">সারা বাংলাদেশ ডেলিভারি</span>
                  <span>ঢাকার ভিতরে: ৳৭০ | ঢাকার বাইরে: ৳১৩০</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">ক্যাশ অন ডেলিভারি (COD)</span>
                  <span>পণ্য হাতে পেয়ে মূল্য পরিশোধ করার ১০০% নিশ্চয়তা</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Contact Information */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-[#3B2D21] pb-2">
              যোগাযোগ ও ঠিকানা
            </h4>
            <div className="space-y-3 text-xs text-[#BFB3A2]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>সিলেট, মৌলভীবাজার, জুড়ী</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href="tel:01343030051"
                  className="hover:text-[#D4AF37] transition-colors font-medium text-white"
                >
                  01343030051
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#D4AF37]">WhatsApp:</span>
                <a
                  href="https://wa.me/8801343030051"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors font-medium text-white"
                >
                  8801343030051
                </a>
              </div>

              {/* Social Media Links (Facebook & TikTok) */}
              <div className="pt-2 border-t border-[#3B2D21]">
                <span className="text-[11px] uppercase tracking-wider text-[#C5A059] font-bold block mb-2">
                  আমাদের সোশ্যাল মিডিয়া
                </span>
                <div className="flex items-center gap-2.5">
                  {/* Facebook Logo Button */}
                  <a
                    href={fbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#1877F2]/15 hover:bg-[#1877F2] text-white rounded-lg border border-[#1877F2]/30 transition-all group"
                    title="ফেসবুক পেজ"
                  >
                    <svg className="w-4 h-4 fill-white shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span className="font-semibold text-xs">Facebook</span>
                  </a>

                  {/* TikTok Logo Button */}
                  <a
                    href={ttUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 bg-black/60 hover:bg-black text-white rounded-lg border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all group"
                    title="টিকটক একাউন্ট"
                  >
                    <svg className="w-4 h-4 fill-white shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.89 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.67 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.33V9.06a8.28 8.28 0 0 0 5.25 1.88v-3.5a4.83 4.83 0 0 1-1.34-.75z"/>
                    </svg>
                    <span className="font-semibold text-xs">TikTok</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#3B2D21] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C7D6D] gap-2">
          <p>© {new Date().getFullYear()} SLY SHOP. সর্বস্বত্ব সংরক্ষিত।</p>
          <p className="flex items-center gap-1">
            <span>প্রিমিয়াম ফ্যাশন ও পোশাক ব্র্যান্ড • বাংলাদেশ</span>
          </p>
        </div>
      </div>

      {/* Info Modal */}
      {activeModal && modalContents[activeModal] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="fixed inset-0" onClick={() => setActiveModal(null)} />
          <div className="relative w-full max-w-lg bg-white text-stone-900 rounded-2xl p-6 shadow-2xl z-10 border border-[#E9DFCA]">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 mb-4">
              <h3 className="font-serif-luxury text-lg font-bold text-[#2C2117]">
                {modalContents[activeModal].title}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-full hover:bg-stone-100 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
              {modalContents[activeModal].content.map((p, idx) => (
                <p key={idx} className="flex items-start gap-2">
                  <span className="text-[#8C6D28] font-bold">•</span>
                  <span>{p}</span>
                </p>
              ))}
            </div>
            <div className="mt-6 pt-3 border-t border-stone-200 text-right">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 bg-[#2C2117] text-white text-xs font-semibold rounded-lg hover:bg-[#453424]"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

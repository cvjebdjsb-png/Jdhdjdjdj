import React from "react";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/8801343030051"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-5 z-40 group flex items-center gap-2 p-3 sm:px-4 sm:py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
      aria-label="Contact on WhatsApp"
      title="হোয়াটসঅ্যাপে যোগাযোগ করুন: 01343030051"
    >
      <div className="relative">
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400" />
      </div>
      <span className="hidden sm:inline-block text-xs font-bold tracking-wide">
        WhatsApp করুন
      </span>
    </a>
  );
};

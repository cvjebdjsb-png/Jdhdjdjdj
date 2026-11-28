import React, { useState, useEffect } from "react";
import {
  X,
  ShoppingBag,
  Truck,
  CheckCircle2,
  AlertCircle,
  Phone,
  ShieldCheck,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { Product, Order } from "../types/index.ts";
import {
  BANGLADESH_DISTRICTS,
  getThanasByDistrict,
  getDeliveryCharge,
} from "../data/bangladeshDistricts.ts";
import {
  formatPrice,
  validateOrderInput,
  createWhatsAppOrderMessage,
} from "../utils/orderCalculation.ts";

interface OrderModalProps {
  product: Product;
  initialColor?: string;
  initialSize?: string;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  product,
  initialColor,
  initialSize,
  onClose,
  onOrderSuccess,
}) => {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("ঢাকা");
  const [thana, setThana] = useState("");
  const [address, setAddress] = useState("");
  const [selectedColor, setSelectedColor] = useState(
    initialColor || (product.colors && product.colors.length > 0 ? product.colors[0] : "ডিফল্ট")
  );
  const [selectedSize, setSelectedSize] = useState(
    initialSize || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : "L")
  );
  const [quantity, setQuantity] = useState(1);
  const [availableThanas, setAvailableThanas] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Update thanas list when district changes
  useEffect(() => {
    const thanas = getThanasByDistrict(district);
    setAvailableThanas(thanas);
    if (thanas.length > 0) {
      setThana(thanas[0]);
    } else {
      setThana("");
    }
  }, [district]);

  // Dynamic delivery charge calculation
  const deliveryCharge = getDeliveryCharge(district);
  const itemTotal = product.offerPrice * quantity;
  const totalAmount = itemTotal + deliveryCharge;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const validation = validateOrderInput({
      customerName,
      phone,
      district,
      thana,
      address,
      quantity,
    });

    if (!validation.isValid) {
      setFormErrors(validation.errors);
      setErrorMsg("অনুগ্রহ করে নিচের লাল চিহ্নিত তথ্যগুলো সঠিকভাবে পূরণ করুন।");
      return;
    }
    setFormErrors({});

    setLoading(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          district,
          thana,
          address,
          productId: product.id,
          productName: product.name,
          productImage: product.images[0],
          selectedColor,
          selectedSize,
          quantity,
          productPrice: product.offerPrice,
          deliveryCharge,
          totalAmount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "অর্ডার সম্পন্ন হতে ব্যর্থ হয়েছে।");
      }

      setCompletedOrder(data.order);
      onOrderSuccess(data.order);
    } catch (err: any) {
      setErrorMsg(err.message || "সার্ভার এরর! অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-2xl bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden z-10 border border-[#E9DFCA] my-auto">
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0E8DC] bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#FAF0D7] flex items-center justify-center text-[#8C6D28]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif-luxury text-lg sm:text-xl font-bold text-[#1A1412]">
                {completedOrder ? "অর্ডার সম্পন্ন হয়েছে!" : "অর্ডার ফর্ম — ক্যাশ অন ডেলিভারি"}
              </h2>
              <p className="text-[11px] text-[#7A6956]">
                {completedOrder
                  ? "আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে।"
                  : "পণ্য হাতে পেয়ে মূল্য পরিশোধ করার ১০০% নিরাপদ সুবিধা"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* If Order is already completed -> Show Success & WhatsApp Confirmation Screen */}
        {completedOrder ? (
          <div className="p-6 sm:p-8 text-center max-h-[80vh] overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 ring-8 ring-emerald-50">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="font-serif-luxury text-2xl font-bold text-[#1A1412] mb-1">
              অভিনন্দন! আপনার অর্ডার সফল হয়েছে
            </h3>
            <p className="text-sm text-stone-600 mb-6">
              অর্ডার নম্বর: <span className="font-bold text-[#8C6D28]">#{completedOrder.orderNumber}</span>
            </p>

            {/* Order Summary Receipt Box */}
            <div className="bg-[#FAF8F5] border border-[#EFE7D8] rounded-xl p-4 sm:p-5 text-left mb-6 text-xs sm:text-sm space-y-2">
              <div className="flex justify-between pb-2 border-b border-[#EAE1D0]">
                <span className="text-stone-500">গ্রাহকের নাম:</span>
                <span className="font-semibold text-stone-800">{completedOrder.customerName}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-[#EAE1D0]">
                <span className="text-stone-500">ফোন নম্বর:</span>
                <span className="font-semibold text-stone-800">{completedOrder.phone}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-[#EAE1D0]">
                <span className="text-stone-500">ডেলিভারি ঠিকানা:</span>
                <span className="font-semibold text-stone-800 text-right">
                  {completedOrder.address}, {completedOrder.thana}, {completedOrder.district}
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-[#EAE1D0]">
                <span className="text-stone-500">পণ্য:</span>
                <span className="font-semibold text-stone-800">
                  {completedOrder.productName} ({completedOrder.selectedSize}, {completedOrder.selectedColor})
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-[#EAE1D0]">
                <span className="text-stone-500">পরিমাণ:</span>
                <span className="font-semibold text-stone-800">{completedOrder.quantity} টি</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-[#EAE1D0]">
                <span className="text-stone-500">ডেলিভারি চার্জ:</span>
                <span className="font-semibold text-stone-800">{formatPrice(completedOrder.deliveryCharge)}</span>
              </div>
              <div className="flex justify-between pt-1 text-base font-bold text-[#8C6D28]">
                <span>সর্বমোট প্রদেয় বিল:</span>
                <span>{formatPrice(completedOrder.totalAmount)}</span>
              </div>
            </div>

            {/* WhatsApp Confirmation Action Button */}
            <div className="space-y-3">
              <a
                href={`https://wa.me/8801343030051?text=${createWhatsAppOrderMessage(completedOrder)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>হোয়াটসঅ্যাপে অর্ডার কনফার্ম করুন (WhatsApp Confirm)</span>
                <ExternalLink className="w-4 h-4 ml-1 opacity-70" />
              </a>

              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 text-xs font-semibold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors"
              >
                কেনাকাটা চালিয়ে যান (Continue Shopping)
              </button>
            </div>
          </div>
        ) : (
          /* Order Form Submission */
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8 max-h-[80vh] overflow-y-auto">
            {/* Selected Product Summary Mini Strip */}
            <div className="flex items-center gap-3 p-3 bg-[#FAF7F2] rounded-xl border border-[#ECE2D0] mb-5">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-14 h-16 object-cover rounded-lg border border-[#E0D4BE] shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-[#1A1412] truncate">
                  {product.name}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-bold text-[#8C6D28]">
                    {formatPrice(product.offerPrice)}
                  </span>
                  <span className="text-[11px] text-stone-500">
                    ক্যাটেগরি: {product.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Error banner if any */}
            {errorMsg && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-4">
              {/* Product Variants (Color, Size & Quantity) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-[#FAF8F5] rounded-xl border border-[#EFE7D8]">
                {/* Color Selection */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    রং নির্বাচন:
                  </label>
                  <select
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-stone-300 rounded-lg focus:outline-hidden focus:border-[#8C6D28]"
                  >
                    {product.colors && product.colors.length > 0 ? (
                      product.colors.map((c, i) => (
                        <option key={i} value={c}>
                          {c}
                        </option>
                      ))
                    ) : (
                      <option value="ডিফল্ট">ডিফল্ট রং</option>
                    )}
                  </select>
                </div>

                {/* Size Selection */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    সাইজ নির্বাচন:
                  </label>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-stone-300 rounded-lg focus:outline-hidden focus:border-[#8C6D28]"
                  >
                    {product.sizes && product.sizes.length > 0 ? (
                      product.sizes.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))
                    ) : (
                      <option value="L">L</option>
                    )}
                  </select>
                </div>

                {/* Quantity Stepper */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    পণ্যের পরিমাণ:
                  </label>
                  <div className="flex items-center border border-stone-300 rounded-lg bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center text-xs font-bold text-stone-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Customer Name */}
              <div>
                <label className="block text-xs font-bold text-[#1A1412] mb-1">
                  আপনার নাম <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="আপনার সম্পূর্ণ নাম লিখুন"
                  className={`w-full p-2.5 text-sm bg-white border rounded-xl focus:outline-hidden ${
                    formErrors.customerName
                      ? "border-red-400 bg-red-50/50"
                      : "border-stone-300 focus:border-[#8C6D28] focus:ring-1 focus:ring-[#8C6D28]"
                  }`}
                  required
                />
                {formErrors.customerName && (
                  <p className="text-[11px] text-red-600 mt-1">{formErrors.customerName}</p>
                )}
              </div>

              {/* Customer Phone */}
              <div>
                <label className="block text-xs font-bold text-[#1A1412] mb-1">
                  মোবাইল নম্বর <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01xxxxxxxxx (১১ ডিজিট)"
                  className={`w-full p-2.5 text-sm bg-white border rounded-xl focus:outline-hidden ${
                    formErrors.phone
                      ? "border-red-400 bg-red-50/50"
                      : "border-stone-300 focus:border-[#8C6D28] focus:ring-1 focus:ring-[#8C6D28]"
                  }`}
                  required
                />
                {formErrors.phone && (
                  <p className="text-[11px] text-red-600 mt-1">{formErrors.phone}</p>
                )}
              </div>

              {/* District & Thana row (Complete 64 Bangladesh Districts) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* 64 Districts Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-[#1A1412] mb-1">
                    জেলা <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full p-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-hidden focus:border-[#8C6D28]"
                    required
                  >
                    {BANGLADESH_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.nameBn}>
                        {d.nameBn} ({d.nameEn})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Thana / Upazila Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-[#1A1412] mb-1">
                    থানা / উপজেলা <span className="text-red-500">*</span>
                  </label>
                  {availableThanas.length > 0 ? (
                    <select
                      value={thana}
                      onChange={(e) => setThana(e.target.value)}
                      className="w-full p-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-hidden focus:border-[#8C6D28]"
                      required
                    >
                      {availableThanas.map((t, idx) => (
                        <option key={idx} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={thana}
                      onChange={(e) => setThana(e.target.value)}
                      placeholder="থানার নাম লিখুন"
                      className="w-full p-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-hidden focus:border-[#8C6D28]"
                      required
                    />
                  )}
                  {formErrors.thana && (
                    <p className="text-[11px] text-red-600 mt-1">{formErrors.thana}</p>
                  )}
                </div>
              </div>

              {/* Delivery Full Address */}
              <div>
                <label className="block text-xs font-bold text-[#1A1412] mb-1">
                  সম্পূর্ণ ডেলিভারি ঠিকানা <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="বাসা/হোল্ডিং নম্বর, রোড নম্বর, এলাকা বা গ্রামীণ ঠিকানার বিবরণ..."
                  rows={2}
                  className={`w-full p-2.5 text-sm bg-white border rounded-xl focus:outline-hidden resize-none ${
                    formErrors.address
                      ? "border-red-400 bg-red-50/50"
                      : "border-stone-300 focus:border-[#8C6D28] focus:ring-1 focus:ring-[#8C6D28]"
                  }`}
                  required
                />
                {formErrors.address && (
                  <p className="text-[11px] text-red-600 mt-1">{formErrors.address}</p>
                )}
              </div>

              {/* Delivery Charge System Notice & Calculation */}
              <div className="bg-[#FAF8F5] border border-[#EFE7D8] rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-stone-600">
                  <span>পণ্যের মূল্য ({quantity} টি):</span>
                  <span className="font-semibold text-stone-900">{formatPrice(itemTotal)}</span>
                </div>
                <div className="flex items-center justify-between text-stone-600">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#8C6D28]" />
                    <span>
                      ডেলিভারি চার্জ ({district === "ঢাকা" ? "ঢাকার ভিতরে ৳৭০" : "ঢাকার বাইরে ৳১৩০"}):
                    </span>
                  </span>
                  <span className="font-semibold text-stone-900">{formatPrice(deliveryCharge)}</span>
                </div>
                <div className="border-t border-[#EAE0CD] pt-2 flex items-center justify-between text-sm font-bold text-[#1A1412]">
                  <span>সর্বমোট বিল:</span>
                  <span className="text-base text-[#8C6D28]">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              {/* Cash on Delivery Notice */}
              <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl flex items-center gap-2.5 text-xs text-amber-900">
                <ShieldCheck className="w-5 h-5 text-[#8C6D28] shrink-0" />
                <div>
                  <span className="font-bold">পেমেন্ট মেথড: Cash on Delivery (ক্যাশ অন ডেলিভারি)</span>
                  <p className="text-[11px] text-amber-800">
                    কোন অগ্রিম পেমেন্টের প্রয়োজন নেই। পার্সেল ডেলিভারি ম্যানের থেকে বুঝে নিয়ে মূল্য দিন।
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 bg-[#8C6D28] hover:bg-[#73581E] disabled:bg-stone-300 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                {loading ? (
                  <span>অর্ডার প্রসেস হচ্ছে...</span>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>অর্ডার নিশ্চিত করুন (Confirm Order) — {formatPrice(totalAmount)}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

import { getDeliveryCharge } from "../data/bangladeshDistricts.ts";

export interface OrderInput {
  customerName: string;
  phone: string;
  district: string;
  thana: string;
  address: string;
  selectedColor?: string;
  selectedSize?: string;
  quantity: number;
}

export function calculateDeliveryCharge(district: string): number {
  return getDeliveryCharge(district);
}

export function calculateDiscount(oldPrice: number, offerPrice: number): number {
  if (!oldPrice || oldPrice <= offerPrice) return 0;
  return Math.round(((oldPrice - offerPrice) / oldPrice) * 100);
}

export function calculateOrderTotal(
  unitPrice: number,
  quantity: number,
  deliveryCharge: number
): number {
  const safeQty = Math.max(1, quantity || 1);
  return unitPrice * safeQty + deliveryCharge;
}

export function validateBangladeshiPhone(phone: string): boolean {
  if (!phone) return false;
  // Clean spaces and hyphens, handle +88 prefix if entered
  const cleaned = phone.replace(/[\s-]/g, "");
  const localNum = cleaned.startsWith("+88")
    ? cleaned.slice(3)
    : cleaned.startsWith("88")
    ? cleaned.slice(2)
    : cleaned;
  // Bangladeshi mobile numbers: 11 digits starting with 01[3-9]
  return /^01[3-9]\d{8}$/.test(localNum);
}

export function validateOrderInput(input: Partial<OrderInput>): {
  isValid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!input.customerName || input.customerName.trim().length < 2) {
    errors.customerName = "আপনার সম্পূর্ণ নাম লিখুন";
  }

  if (!input.phone || !validateBangladeshiPhone(input.phone)) {
    errors.phone = "সঠিক ১১ ডিজিটের ফোন নম্বর দিন (যেমন: 017xxxxxxxx)";
  }

  if (!input.district || input.district.trim().length === 0) {
    errors.district = "জেলা নির্বাচন করুন";
  }

  if (!input.thana || input.thana.trim().length === 0) {
    errors.thana = "থানা / উপজেলা নির্বাচন করুন";
  }

  if (!input.address || input.address.trim().length < 5) {
    errors.address = "সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন (রোড, বাড়ি নম্বর, এলাকা)";
  }

  if (!input.quantity || input.quantity < 1) {
    errors.quantity = "কমপক্ষে ১টি পণ্য নির্বাচন করুন";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

export function createWhatsAppOrderMessage(order: {
  orderId?: string;
  orderNumber?: string;
  customerName: string;
  phone: string;
  district: string;
  thana: string;
  address: string;
  productName: string;
  selectedColor?: string;
  selectedSize?: string;
  quantity: number;
  productPrice: number;
  deliveryCharge: number;
  totalAmount: number;
}): string {
  const displayId = order.orderNumber || order.orderId || "SLY-ORDER";
  const message = `🛍️ *নতুন অর্ডার - SLY SHOP*
━━━━━━━━━━━━━━━━━━━━
🆔 *অর্ডার আইডি:* #${displayId}
👤 *নাম:* ${order.customerName}
📞 *ফোন:* ${order.phone}
📍 *জেলা:* ${order.district}
🏢 *থানা:* ${order.thana}
🏠 *ঠিকানা:* ${order.address}
━━━━━━━━━━━━━━━━━━━━
📦 *পণ্য:* ${order.productName}
🎨 *রং:* ${order.selectedColor || "N/A"}
📏 *সাইজ:* ${order.selectedSize || "N/A"}
🔢 *পরিমাণ:* ${order.quantity}
💰 *মূল্য:* ৳${order.productPrice * order.quantity}
🚚 *ডেলিভারি চার্জ:* ৳${order.deliveryCharge}
💵 *সর্বমোট বিল:* ৳${order.totalAmount}
💳 *পেমেন্ট:* Cash on Delivery (ক্যাশ অন ডেলিভারি)
━━━━━━━━━━━━━━━━━━━━
ধন্যবাদ SLY SHOP-এর সাথে থাকার জন্য! ❤️`;

  return encodeURIComponent(message);
}

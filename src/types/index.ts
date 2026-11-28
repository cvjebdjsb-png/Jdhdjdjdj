export interface Product {
  id: string;
  name: string;
  description: string;
  category: "ছেলেদের" | "মেয়েদের" | "বাচ্চাদের";
  oldPrice: number;
  offerPrice: number;
  discount: number;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  inStock: boolean;
  createdAt: string;
  isDeleted: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  district: string;
  thana: string;
  address: string;
  productId: string;
  productName: string;
  productImage: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
  productPrice: number;
  deliveryCharge: number;
  totalAmount: number;
  paymentMethod: string;
  status: "নতুন অর্ডার" | "অর্ডার নিশ্চিত" | "প্যাকেজ প্রস্তুত" | "পাঠানো হয়েছে" | "ডেলিভারি সম্পন্ন" | "বাতিল";
  createdAt: string;
  isDeleted: boolean;
}

export interface BannerConfig {
  id: string;
  heading: string;
  description: string;
  buttonText: string;
  imageUrl: string;
  mobileImageUrl?: string;
  badge: string;
  isDeleted: boolean;
}

export interface CategoryCard {
  id: string;
  name: "ছেলেদের" | "মেয়েদের" | "বাচ্চাদের";
  tagline: string;
  imageUrl: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  newOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalSales: number;
  recentOrders: Order[];
}

export interface SocialLinks {
  facebook: string;
  tiktok: string;
}

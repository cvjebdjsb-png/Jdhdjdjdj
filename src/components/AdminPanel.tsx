import React, { useState, useEffect } from "react";
import {
  X,
  Lock,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Image as ImageIcon,
  Tag,
  ListOrdered,
  Trash2,
  RotateCcw,
  Plus,
  Edit2,
  Trash,
  CheckCircle,
  ExternalLink,
  Phone,
  RefreshCw,
  LogOut,
  Upload,
  Sparkles,
  AlertTriangle,
  Share2,
} from "lucide-react";
import {
  Product,
  Order,
  BannerConfig,
  CategoryCard,
  DashboardStats,
  SocialLinks,
} from "../types/index.ts";
import { formatPrice } from "../utils/orderCalculation.ts";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshData: () => void;
  banner: BannerConfig;
  categories: CategoryCard[];
  bulletPoints: string[];
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  onRefreshData,
  banner: initialBanner,
  categories: initialCategories,
  bulletPoints: initialBulletPoints,
}) => {
  // Auth state
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [adminToken, setAdminToken] = useState<string>(() => {
    return localStorage.getItem("sly_admin_token") || "";
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Active view tab
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "orders" | "products" | "banner" | "categories" | "bullets" | "socials" | "trash"
  >("dashboard");

  // Data states
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [banner, setBanner] = useState<BannerConfig>(initialBanner);
  const [categories, setCategories] = useState<CategoryCard[]>(initialCategories);
  const [bulletPoints, setBulletPoints] = useState<string[]>(initialBulletPoints);
  const [socialLinks, setSocialLinks] = useState<SocialLinks>({
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  });
  const [trashData, setTrashData] = useState<{ products: Product[]; orders: Order[] }>({
    products: [],
    orders: [],
  });

  const [loading, setLoading] = useState(false);
  const [successToast, setSuccessToast] = useState("");

  // Product Add / Edit Modal state
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Category Edit Modal state
  const [editingCategory, setEditingCategory] = useState<CategoryCard | null>(null);

  // Order status filter
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>("all");

  const showNotification = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(""), 3500);
  };

  // Verify session on mount
  useEffect(() => {
    if (adminToken) {
      fetch("/api/admin/verify", {
        headers: { Authorization: `Bearer ${adminToken}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.authenticated) {
            setIsAuthenticated(true);
            fetchAllAdminData();
          } else {
            localStorage.removeItem("sly_admin_token");
            setAdminToken("");
            setIsAuthenticated(false);
          }
        })
        .catch(() => setIsAuthenticated(false));
    }
  }, [adminToken]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "ভুল পাসওয়ার্ড!");
      }

      setAdminToken(data.token);
      localStorage.setItem("sly_admin_token", data.token);
      setIsAuthenticated(true);
      setPassword("");
      showNotification("এডমিন প্যানেলে সফলভাবে লগইন হয়েছে!");
      fetchAllAdminData();
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
    } catch {}
    localStorage.removeItem("sly_admin_token");
    setAdminToken("");
    setIsAuthenticated(false);
    onClose();
  };

  const fetchAllAdminData = async () => {
    if (!adminToken) return;
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${adminToken}` };
      const [statsRes, ordersRes, productsRes, trashRes, bannerRes, catRes, bulletsRes, socialsRes] =
        await Promise.all([
          fetch("/api/admin/stats", { headers }),
          fetch("/api/orders", { headers }),
          fetch("/api/products", { headers }),
          fetch("/api/admin/trash", { headers }),
          fetch("/api/banner"),
          fetch("/api/categories"),
          fetch("/api/bullets"),
          fetch("/api/socials"),
        ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (ordersRes.ok) setOrders(await ordersRes.json());
      if (productsRes.ok) setProducts(await productsRes.json());
      if (trashRes.ok) setTrashData(await trashRes.json());
      if (bannerRes.ok) setBanner(await bannerRes.json());
      if (catRes.ok) setCategories(await catRes.json());
      if (bulletsRes.ok) setBulletPoints(await bulletsRes.json());
      if (socialsRes && socialsRes.ok) setSocialLinks(await socialsRes.json());
    } catch (error) {
      console.error("Admin data fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Order Actions
  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        showNotification("অর্ডারের স্ট্যাটাস সফলভাবে আপডেট করা হয়েছে।");
        fetchAllAdminData();
        onRefreshData();
      }
    } catch (e) {
      alert("স্ট্যাটাস আপডেট ব্যর্থ হয়েছে।");
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm("আপনি কি নিশ্চিত এই অর্ডারটি ট্র্যাশে পাঠাতে চান?")) return;
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        showNotification("অর্ডার ট্র্যাশে পাঠানো হয়েছে।");
        fetchAllAdminData();
        onRefreshData();
      }
    } catch {}
  };

  const handleRestoreOrder = async (orderId: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/restore`, {
        method: "POST",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        showNotification("অর্ডার রিস্টোর করা হয়েছে।");
        fetchAllAdminData();
        onRefreshData();
      }
    } catch {}
  };

  const handlePermanentDeleteOrder = async (orderId: string) => {
    if (!confirm("সাবধান! এই অর্ডারটি চিরতরে মুছে ফেলা হবে। আপনি কি নিশ্চিত?")) return;
    try {
      const res = await fetch(`/api/orders/${orderId}/permanent`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        showNotification("অর্ডার স্থায়ীভাবে মুছে ফেলা হয়েছে।");
        fetchAllAdminData();
      }
    } catch {}
  };

  const handleRestoreAllOrders = async () => {
    if (!confirm("আপনি কি ট্র্যাশে থাকা সব অর্ডার রিস্টোর করতে চান?")) return;
    try {
      const res = await fetch("/api/orders/restore-all", {
        method: "POST",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        showNotification("সব অর্ডার রিস্টোর করা হয়েছে।");
        fetchAllAdminData();
        onRefreshData();
      }
    } catch {}
  };

  // Product Actions
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      const isEdit = Boolean(editingProduct.id);
      const url = isEdit ? `/api/products/${editingProduct.id}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(editingProduct),
      });

      if (res.ok) {
        showNotification(isEdit ? "পণ্য আপডেট করা হয়েছে।" : "নতুন পণ্য যুক্ত করা হয়েছে।");
        setIsProductModalOpen(false);
        setEditingProduct(null);
        fetchAllAdminData();
        onRefreshData();
      } else {
        const d = await res.json();
        alert(d.error || "পণ্য সংরক্ষণে সমস্যা হয়েছে।");
      }
    } catch (e) {
      alert("পণ্য সংরক্ষণে সমস্যা হয়েছে।");
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm("আপনি কি নিশ্চিত এই পণ্যটি ট্র্যাশে পাঠাতে চান?")) return;
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        showNotification("পণ্য ট্র্যাশে পাঠানো হয়েছে।");
        fetchAllAdminData();
        onRefreshData();
      }
    } catch {}
  };

  const handleRestoreProduct = async (productId: string) => {
    try {
      const res = await fetch(`/api/products/${productId}/restore`, {
        method: "POST",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        showNotification("পণ্য রিস্টোর করা হয়েছে।");
        fetchAllAdminData();
        onRefreshData();
      }
    } catch {}
  };

  const handlePermanentDeleteProduct = async (productId: string) => {
    if (!confirm("সাবধান! এই পণ্যটি চিরতরে মুছে ফেলা হবে। আপনি কি নিশ্চিত?")) return;
    try {
      const res = await fetch(`/api/products/${productId}/permanent`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        showNotification("পণ্য স্থায়ীভাবে মুছে ফেলা হয়েছে।");
        fetchAllAdminData();
      }
    } catch {}
  };

  // Banner Actions
  const handleSaveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/banner", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(banner),
      });
      if (res.ok) {
        showNotification("ব্যানার সফলভাবে আপডেট করা হয়েছে।");
        onRefreshData();
      }
    } catch {}
  };

  // Category Actions
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    try {
      const res = await fetch(`/api/categories/${editingCategory.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(editingCategory),
      });
      if (res.ok) {
        showNotification("ক্যাটেগরি আপডেট করা হয়েছে।");
        setEditingCategory(null);
        fetchAllAdminData();
        onRefreshData();
      }
    } catch {}
  };

  // Bullet Points Actions
  const handleSaveBullets = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/bullets", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ bullets: bulletPoints }),
      });
      if (res.ok) {
        showNotification("বুলেট পয়েন্ট তালিকা সফলভাবে আপডেট হয়েছে।");
        onRefreshData();
      }
    } catch {}
  };

  // Social Links Actions
  const handleSaveSocials = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/socials", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(socialLinks),
      });
      if (res.ok) {
        showNotification("সোশ্যাল মিডিয়া লিংক সফলভাবে সংরক্ষিত হয়েছে।");
        fetchAllAdminData();
        onRefreshData();
      }
    } catch {
      alert("সোশ্যাল মিডিয়া লিংক সংরক্ষণে সমস্যা হয়েছে।");
    }
  };

  // Image Upload Handler
  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onComplete: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({
            dataUrl: base64,
            filename: file.name,
          }),
        });
        const data = await res.json();
        if (data.success && data.url) {
          onComplete(data.url);
          showNotification("ছবি সফলভাবে আপলোড হয়েছে!");
        } else {
          alert("ইমেজ আপলোড ব্যর্থ হয়েছে");
        }
      } catch (err) {
        alert("ইমেজ আপলোড এরর");
      }
    };
    reader.readAsDataURL(file);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm overflow-hidden animate-in fade-in">
      {/* Toast notification */}
      {successToast && (
        <div className="fixed top-5 right-5 z-60 bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 animate-in slide-in-from-top">
          <CheckCircle className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Main Admin Modal Window */}
      <div className="relative w-full max-w-6xl h-[92vh] bg-white rounded-2xl md:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-[#D5C29D]">
        {/* Top Header */}
        <div className="px-5 py-3.5 bg-[#2C2117] text-white flex items-center justify-between border-b border-[#3D2F22]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37] text-[#2C2117] flex items-center justify-center font-bold">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif-luxury text-lg sm:text-xl font-bold tracking-wide">
                SLY SHOP — এডমিন প্যানেল
              </h2>
              <p className="text-[11px] text-[#D4AF37]">
                {isAuthenticated ? "নিরাপদ ম্যানেজমেন্ট ড্যাশবোর্ড" : "লগইন করুন"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <>
                <button
                  onClick={fetchAllAdminData}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  title="রিফ্রেশ করুন"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                </button>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 bg-red-600/80 hover:bg-red-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">লগআউট</span>
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-stone-300 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* If not authenticated -> Login Screen */}
        {!isAuthenticated ? (
          <div className="flex-1 flex items-center justify-center p-6 bg-[#FAF7F2]">
            <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-[#E8DEC8]">
              <div className="w-12 h-12 rounded-full bg-[#FAF0D7] text-[#8C6D28] flex items-center justify-center mx-auto mb-4">
                <Lock className="w-6 h-6" />
              </div>

              <h3 className="font-serif-luxury text-xl font-bold text-center text-[#2C2117] mb-1">
                এডমিন অথেন্টিকেশন
              </h3>
              <p className="text-xs text-stone-500 text-center mb-6">
                এডমিন প্যানেলে প্রবেশের জন্য পাসওয়ার্ড প্রদান করুন
              </p>

              {authError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    এডমিন পাসওয়ার্ড:
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="পাসওয়ার্ড লিখুন..."
                    className="w-full p-2.5 text-sm border border-stone-300 rounded-xl focus:outline-hidden focus:border-[#8C6D28] focus:ring-1 focus:ring-[#8C6D28]"
                    required
                    autoFocus
                  />
                  <p className="text-[11px] text-stone-400 mt-1">
                    প্রদত্ত পাসওয়ার্ড দিয়ে আনলক করুন
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#2C2117] hover:bg-[#433324] text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4 text-[#D4AF37]" />
                  <span>{loading ? "যাচাই করা হচ্ছে..." : "এডমিন লগইন করুন"}</span>
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated Admin Dashboard Layout */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-[#FAF8F5]">
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-56 bg-white border-r border-[#EBE2D3] p-2 sm:p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto shrink-0">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === "dashboard"
                    ? "bg-[#2C2117] text-[#FAF8F5] shadow-xs"
                    : "text-stone-700 hover:bg-[#FAF4E6]"
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-[#C5A059]" />
                <span>ড্যাশবোর্ড</span>
              </button>

              <button
                onClick={() => setActiveTab("orders")}
                className={`flex items-center justify-between px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === "orders"
                    ? "bg-[#2C2117] text-[#FAF8F5] shadow-xs"
                    : "text-stone-700 hover:bg-[#FAF4E6]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
                  <span>অর্ডার সমূহ</span>
                </div>
                {orders.filter((o) => o.status === "নতুন অর্ডার").length > 0 && (
                  <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                    {orders.filter((o) => o.status === "নতুন অর্ডার").length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("products")}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === "products"
                    ? "bg-[#2C2117] text-[#FAF8F5] shadow-xs"
                    : "text-stone-700 hover:bg-[#FAF4E6]"
                }`}
              >
                <Package className="w-4 h-4 text-[#C5A059]" />
                <span>পণ্য ম্যানেজমেন্ট</span>
              </button>

              <button
                onClick={() => setActiveTab("banner")}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === "banner"
                    ? "bg-[#2C2117] text-[#FAF8F5] shadow-xs"
                    : "text-stone-700 hover:bg-[#FAF4E6]"
                }`}
              >
                <ImageIcon className="w-4 h-4 text-[#C5A059]" />
                <span>ব্যানার এডিটর</span>
              </button>

              <button
                onClick={() => setActiveTab("categories")}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === "categories"
                    ? "bg-[#2C2117] text-[#FAF8F5] shadow-xs"
                    : "text-stone-700 hover:bg-[#FAF4E6]"
                }`}
              >
                <Tag className="w-4 h-4 text-[#C5A059]" />
                <span>ক্যাটেগরি ম্যানেজমেন্ট</span>
              </button>

              <button
                onClick={() => setActiveTab("bullets")}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === "bullets"
                    ? "bg-[#2C2117] text-[#FAF8F5] shadow-xs"
                    : "text-stone-700 hover:bg-[#FAF4E6]"
                }`}
              >
                <ListOrdered className="w-4 h-4 text-[#C5A059]" />
                <span>বুলেট পয়েন্ট ইনফো</span>
              </button>

              <button
                onClick={() => setActiveTab("socials")}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === "socials"
                    ? "bg-[#2C2117] text-[#FAF8F5] shadow-xs"
                    : "text-stone-700 hover:bg-[#FAF4E6]"
                }`}
              >
                <Share2 className="w-4 h-4 text-[#C5A059]" />
                <span>সোশ্যাল মিডিয়া লিংক</span>
              </button>

              <button
                onClick={() => setActiveTab("trash")}
                className={`flex items-center justify-between px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
                  activeTab === "trash"
                    ? "bg-[#2C2117] text-[#FAF8F5] shadow-xs"
                    : "text-stone-700 hover:bg-[#FAF4E6]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Trash2 className="w-4 h-4 text-red-500" />
                  <span>ট্র্যাশ (Trash)</span>
                </div>
                {trashData.orders.length + trashData.products.length > 0 && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-stone-200 text-stone-700">
                    {trashData.orders.length + trashData.products.length}
                  </span>
                )}
              </button>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
              {/* TAB 1: DASHBOARD */}
              {activeTab === "dashboard" && stats && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-bold text-[#2C2117]">
                      ড্যাশবোর্ড ওভারভিউ
                    </h3>
                    <p className="text-xs text-stone-500">
                      SLY SHOP এর বিক্রয় ও অর্ডার সম্পর্কিত পরিসংখ্যান
                    </p>
                  </div>

                  {/* 6 Stats Metric Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    <div className="bg-white p-4 rounded-xl border border-[#E8DEC8] shadow-2xs">
                      <span className="text-xs text-stone-500 block">মোট পণ্য</span>
                      <span className="text-2xl font-bold text-[#2C2117] tabular-nums">
                        {stats.totalProducts} টি
                      </span>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-[#E8DEC8] shadow-2xs">
                      <span className="text-xs text-stone-500 block">মোট অর্ডার</span>
                      <span className="text-2xl font-bold text-[#2C2117] tabular-nums">
                        {stats.totalOrders} টি
                      </span>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-amber-200 bg-amber-50/50 shadow-2xs">
                      <span className="text-xs text-amber-800 block">নতুন অর্ডার (New)</span>
                      <span className="text-2xl font-bold text-amber-900 tabular-nums">
                        {stats.newOrders} টি
                      </span>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 shadow-2xs">
                      <span className="text-xs text-emerald-800 block">সম্পন্ন ডেলিভারি</span>
                      <span className="text-2xl font-bold text-emerald-900 tabular-nums">
                        {stats.completedOrders} টি
                      </span>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-red-200 bg-red-50/50 shadow-2xs">
                      <span className="text-xs text-red-800 block">বাতিল অর্ডার</span>
                      <span className="text-2xl font-bold text-red-900 tabular-nums">
                        {stats.cancelledOrders} টি
                      </span>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-[#D5C29D] bg-[#FAF5E8] shadow-2xs">
                      <span className="text-xs text-[#8C6D28] block">মোট বিক্রয় (Total Sales)</span>
                      <span className="text-2xl font-bold text-[#8C6D28] tabular-nums">
                        {formatPrice(stats.totalSales)}
                      </span>
                    </div>
                  </div>

                  {/* Recent Orders Table */}
                  <div className="bg-white rounded-2xl border border-[#E8DEC8] p-4 sm:p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-sm text-[#2C2117]">সাম্প্রতিক অর্ডার সমূহ</h4>
                      <button
                        onClick={() => setActiveTab("orders")}
                        className="text-xs text-[#8C6D28] font-bold hover:underline"
                      >
                        সব অর্ডার দেখুন →
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#FAF7F2] text-stone-600 font-bold border-b border-stone-200">
                          <tr>
                            <th className="p-2.5">অর্ডার আইডি</th>
                            <th className="p-2.5">গ্রাহক</th>
                            <th className="p-2.5">পণ্য</th>
                            <th className="p-2.5">মোট মূল্য</th>
                            <th className="p-2.5">স্ট্যাটাস</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                          {stats.recentOrders.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="p-4 text-center text-stone-400">
                                কোনো অর্ডার নেই
                              </td>
                            </tr>
                          ) : (
                            stats.recentOrders.map((o) => (
                              <tr key={o.id} className="hover:bg-stone-50">
                                <td className="p-2.5 font-bold text-[#8C6D28]">#{o.orderNumber}</td>
                                <td className="p-2.5">
                                  <span className="font-bold block">{o.customerName}</span>
                                  <span className="text-stone-400 text-[11px]">{o.phone}</span>
                                </td>
                                <td className="p-2.5">{o.productName}</td>
                                <td className="p-2.5 font-bold">{formatPrice(o.totalAmount)}</td>
                                <td className="p-2.5">
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#FAF0D7] text-[#8C6D28]">
                                    {o.status}
                                  </span>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ORDERS MANAGEMENT */}
              {activeTab === "orders" && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif-luxury text-2xl font-bold text-[#2C2117]">
                        অর্ডার ম্যানেজমেন্ট ({orders.length})
                      </h3>
                      <p className="text-xs text-stone-500">
                        সব কাস্টমার অর্ডার বিবরণ, ডেলিভারি ঠিকানা ও স্ট্যাটাস পরিবর্তন
                      </p>
                    </div>

                    {/* Filter by status */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-stone-600">ফিল্টার:</span>
                      <select
                        value={orderStatusFilter}
                        onChange={(e) => setOrderStatusFilter(e.target.value)}
                        className="text-xs p-2 bg-white border border-stone-300 rounded-lg"
                      >
                        <option value="all">সব অর্ডার ({orders.length})</option>
                        <option value="নতুন অর্ডার">নতুন অর্ডার</option>
                        <option value="অর্ডার নিশ্চিত">অর্ডার নিশ্চিত</option>
                        <option value="প্যাকেজ প্রস্তুত">প্যাকেজ প্রস্তুত</option>
                        <option value="পাঠানো হয়েছে">পাঠানো হয়েছে</option>
                        <option value="ডেলিভারি সম্পন্ন">ডেলিভারি সম্পন্ন</option>
                        <option value="বাতিল">বাতিল</option>
                      </select>
                    </div>
                  </div>

                  {/* Orders Cards List */}
                  <div className="space-y-3">
                    {orders
                      .filter((o) =>
                        orderStatusFilter === "all" ? true : o.status === orderStatusFilter
                      )
                      .map((o) => (
                        <div
                          key={o.id}
                          className="bg-white p-4 rounded-xl border border-[#E8DEC8] shadow-2xs space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-stone-100">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-bold text-[#8C6D28]">
                                #{o.orderNumber}
                              </span>
                              <span className="text-xs text-stone-400">
                                {new Date(o.createdAt).toLocaleString("bn-BD")}
                              </span>
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                                {o.paymentMethod}
                              </span>
                            </div>

                            {/* Status Changer */}
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-stone-600">স্ট্যাটাস:</span>
                              <select
                                value={o.status}
                                onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                                className="text-xs font-bold p-1.5 bg-[#FAF7F2] border border-[#D5C29D] rounded-lg text-[#2C2117]"
                              >
                                <option value="নতুন অর্ডার">নতুন অর্ডার</option>
                                <option value="অর্ডার নিশ্চিত">অর্ডার নিশ্চিত</option>
                                <option value="প্যাকেজ প্রস্তুত">প্যাকেজ প্রস্তুত</option>
                                <option value="পাঠানো হয়েছে">পাঠানো হয়েছে</option>
                                <option value="ডেলিভারি সম্পন্ন">ডেলিভারি সম্পন্ন</option>
                                <option value="বাতিল">বাতিল</option>
                              </select>

                              {/* Delete to Trash */}
                              <button
                                onClick={() => handleDeleteOrder(o.id)}
                                className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                                title="ট্র্যাশে পাঠান"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Customer & Product Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
                            {/* Product preview */}
                            <div className="md:col-span-4 flex items-start gap-3">
                              <img
                                src={o.productImage}
                                alt={o.productName}
                                className="w-16 h-20 object-cover rounded-lg border border-stone-200 shrink-0"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h5 className="font-bold text-stone-900 text-sm leading-tight">
                                  {o.productName}
                                </h5>
                                <p className="text-stone-600 mt-1">
                                  সাইজ: <strong>{o.selectedSize}</strong> | রং:{" "}
                                  <strong>{o.selectedColor}</strong>
                                </p>
                                <p className="text-stone-600">
                                  পরিমাণ: <strong>{o.quantity} টি</strong>
                                </p>
                              </div>
                            </div>

                            {/* Customer details */}
                            <div className="md:col-span-5 space-y-1">
                              <p>
                                <span className="text-stone-500">গ্রাহক:</span>{" "}
                                <strong className="text-stone-900">{o.customerName}</strong>
                              </p>
                              <p className="flex items-center gap-1.5">
                                <span className="text-stone-500">ফোন:</span>
                                <strong className="text-stone-900">{o.phone}</strong>
                                <a
                                  href={`https://wa.me/88${o.phone.replace(/[^0-9]/g, "")}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-emerald-700 hover:underline flex items-center gap-0.5 ml-2"
                                >
                                  <Phone className="w-3 h-3 text-emerald-600" />
                                  <span>WhatsApp</span>
                                </a>
                              </p>
                              <p>
                                <span className="text-stone-500">ঠিকানা:</span>{" "}
                                <span className="text-stone-800">{o.address}</span>
                              </p>
                              <p>
                                <span className="text-stone-500">জেলা/থানা:</span>{" "}
                                <span className="text-stone-800">
                                  {o.thana}, {o.district}
                                </span>
                              </p>
                            </div>

                            {/* Amount breakdown */}
                            <div className="md:col-span-3 bg-[#FAF8F5] p-3 rounded-xl border border-[#EDE4D2] flex flex-col justify-between">
                              <div className="space-y-1 text-[11px]">
                                <div className="flex justify-between">
                                  <span>পণ্যের দাম:</span>
                                  <span>{formatPrice(o.productPrice * o.quantity)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>ডেলিভারি চার্জ:</span>
                                  <span>{formatPrice(o.deliveryCharge)}</span>
                                </div>
                              </div>
                              <div className="border-t border-[#EAE1D0] pt-1.5 flex justify-between font-bold text-sm text-[#8C6D28]">
                                <span>সর্বমোট:</span>
                                <span>{formatPrice(o.totalAmount)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* TAB 3: PRODUCTS MANAGEMENT */}
              {activeTab === "products" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif-luxury text-2xl font-bold text-[#2C2117]">
                        পণ্য ম্যানেজমেন্ট ({products.length})
                      </h3>
                      <p className="text-xs text-stone-500">নতুন পণ্য যোগ, এডিট ও স্টক নিয়ন্ত্রণ</p>
                    </div>

                    <button
                      onClick={() => {
                        setEditingProduct({
                          name: "",
                          description: "",
                          category: "ছেলেদের",
                          oldPrice: 3000,
                          offerPrice: 2400,
                          images: ["/src/assets/images/product_royal_panjabi_1795820113721.jpg"],
                          colors: ["আইভরি", "ক্রিম"],
                          sizes: ["M", "L", "XL", "XXL"],
                          stock: 20,
                        });
                        setIsProductModalOpen(true);
                      }}
                      className="px-4 py-2 bg-[#8C6D28] hover:bg-[#73581E] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                      <span>নতুন পণ্য যোগ করুন</span>
                    </button>
                  </div>

                  {/* Products Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className="bg-white rounded-xl border border-[#E8DEC8] p-3 flex gap-3 shadow-2xs"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-20 h-24 object-cover rounded-lg border border-stone-200 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] font-semibold text-[#8C6D28] uppercase">
                              {p.category}
                            </span>
                            <h4 className="text-xs font-bold text-[#1A1412] line-clamp-1">{p.name}</h4>
                            <div className="flex items-baseline gap-1.5 mt-1">
                              <span className="text-xs font-bold text-[#8C6D28]">
                                {formatPrice(p.offerPrice)}
                              </span>
                              {p.oldPrice > p.offerPrice && (
                                <span className="text-[10px] text-stone-400 line-through">
                                  {formatPrice(p.oldPrice)}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-stone-500 block">স্টক: {p.stock} টি</span>
                          </div>

                          <div className="flex items-center gap-1.5 mt-2">
                            <button
                              onClick={() => {
                                setEditingProduct(p);
                                setIsProductModalOpen(true);
                              }}
                              className="px-2.5 py-1 text-[11px] font-semibold bg-[#FAF4E6] text-[#8C6D28] hover:bg-[#F2E5C9] rounded-md transition-colors flex items-center gap-1"
                            >
                              <Edit2 className="w-3 h-3" />
                              <span>এডিট</span>
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="px-2.5 py-1 text-[11px] font-semibold bg-red-50 text-red-600 hover:bg-red-100 rounded-md transition-colors flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>ডিলিট</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: BANNER MANAGEMENT */}
              {activeTab === "banner" && (
                <div className="space-y-4 max-w-2xl bg-white p-5 sm:p-6 rounded-2xl border border-[#E8DEC8]">
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-bold text-[#2C2117]">
                      ব্যানার সেটিংস
                    </h3>
                    <p className="text-xs text-stone-500">হোমপেজের প্রধান ফ্যাশন ব্যানার পরিবর্তন করুন</p>
                  </div>

                  <form onSubmit={handleSaveBanner} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">ব্যানার হেডিং:</label>
                      <input
                        type="text"
                        value={banner.heading}
                        onChange={(e) => setBanner({ ...banner, heading: e.target.value })}
                        className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-stone-700 mb-1">বিবরণ (Description):</label>
                      <textarea
                        value={banner.description}
                        onChange={(e) => setBanner({ ...banner, description: e.target.value })}
                        rows={3}
                        className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-stone-700 mb-1">বাটন টেক্সট:</label>
                      <input
                        type="text"
                        value={banner.buttonText}
                        onChange={(e) => setBanner({ ...banner, buttonText: e.target.value })}
                        className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-stone-700 mb-1">ব্যানার ছবির লিংক:</label>
                      <input
                        type="text"
                        value={banner.imageUrl}
                        onChange={(e) => setBanner({ ...banner, imageUrl: e.target.value })}
                        className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg mb-2"
                        required
                      />

                      {/* Upload Button */}
                      <div className="flex items-center gap-2">
                        <label className="px-3 py-1.5 bg-[#FAF4E6] text-[#8C6D28] border border-[#D5C29D] rounded-lg font-semibold cursor-pointer hover:bg-[#F2E5C9] flex items-center gap-1.5">
                          <Upload className="w-3.5 h-3.5" />
                          <span>ডিভাইস থেকে নতুন ছবি আপলোড করুন</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleImageUpload(e, (url) => setBanner({ ...banner, imageUrl: url }))
                            }
                          />
                        </label>
                      </div>

                      {/* Current Preview */}
                      <div className="mt-3 aspect-[16/9] max-w-sm rounded-lg overflow-hidden border border-stone-200">
                        <img
                          src={banner.imageUrl}
                          alt="Banner Preview"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#8C6D28] hover:bg-[#73581E] text-white font-bold rounded-xl text-xs shadow-md"
                    >
                      ব্যানার সেভ করুন
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 5: CATEGORIES MANAGEMENT */}
              {activeTab === "categories" && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-bold text-[#2C2117]">
                      ক্যাটেগরি ম্যানেজমেন্ট
                    </h3>
                    <p className="text-xs text-stone-500">
                      ছেলেদের, মেয়েদের ও বাচ্চাদের ক্যাটেগরি ছবি ও টেক্সট পরিবর্তন
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {categories.map((c) => (
                      <div
                        key={c.id}
                        className="bg-white p-4 rounded-xl border border-[#E8DEC8] shadow-2xs space-y-3"
                      >
                        <div className="aspect-[4/3] rounded-lg overflow-hidden border border-stone-200">
                          <img
                            src={c.imageUrl}
                            alt={c.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <h4 className="font-serif-luxury text-lg font-bold text-[#2C2117]">
                            {c.name}
                          </h4>
                          <p className="text-xs text-stone-600">{c.tagline}</p>
                        </div>
                        <button
                          onClick={() => setEditingCategory(c)}
                          className="w-full py-2 bg-[#FAF4E6] text-[#8C6D28] font-bold text-xs rounded-lg hover:bg-[#F2E5C9] transition-colors flex items-center justify-center gap-1"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>এডিট করুন</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: BULLET POINTS */}
              {activeTab === "bullets" && (
                <div className="space-y-4 max-w-2xl bg-white p-5 sm:p-6 rounded-2xl border border-[#E8DEC8]">
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-bold text-[#2C2117]">
                      বুলেট পয়েন্ট ইনফো ম্যানেজমেন্ট
                    </h3>
                    <p className="text-xs text-stone-500">
                      ব্যানার ও ক্যাটেগরির নিচে প্রদর্শিত ৫টি বুলেট পয়েন্ট পরিবর্তন করুন
                    </p>
                  </div>

                  <form onSubmit={handleSaveBullets} className="space-y-3">
                    {bulletPoints.map((b, idx) => (
                      <div key={idx}>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          পয়েন্ট #{idx + 1}:
                        </label>
                        <input
                          type="text"
                          value={b}
                          onChange={(e) => {
                            const copy = [...bulletPoints];
                            copy[idx] = e.target.value;
                            setBulletPoints(copy);
                          }}
                          className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                          required
                        />
                      </div>
                    ))}

                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#8C6D28] hover:bg-[#73581E] text-white font-bold rounded-xl text-xs shadow-md mt-2"
                    >
                      বুলেট পয়েন্ট সংরক্ষণ করুন
                    </button>
                  </form>
                </div>
              )}

              {/* TAB: SOCIAL MEDIA LINKS */}
              {activeTab === "socials" && (
                <div className="space-y-4 max-w-2xl">
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-bold text-[#2C2117]">
                      সোশ্যাল মিডিয়া লিংক এডিটর
                    </h3>
                    <p className="text-xs text-stone-500">
                      ওয়েবসাইটের নিচে (ফুটার) থাকা ফেসবুক ও টিকটক পেজের লিংক পরিবর্তন ও পরিচালনা করুন
                    </p>
                  </div>

                  <form
                    onSubmit={handleSaveSocials}
                    className="bg-white p-5 rounded-2xl border border-[#E8DEC8] space-y-4 shadow-2xs"
                  >
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1877F2]"></span>
                        <span>ফেসবুক পেজ / প্রোফাইল লিংক (Facebook URL):</span>
                      </label>
                      <input
                        type="url"
                        value={socialLinks.facebook}
                        onChange={(e) =>
                          setSocialLinks({ ...socialLinks, facebook: e.target.value })
                        }
                        placeholder="https://facebook.com/slyshop.bd"
                        className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg focus:border-[#8C6D28]"
                        required
                      />
                      <p className="text-[11px] text-stone-400 mt-1">
                        ভিজিটররা ফুটারে ফেসবুক আইকনে ক্লিক করলে এই লিংকে চলে যাবে।
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-black"></span>
                        <span>টিকটক পেজ / প্রোফাইল লিংক (TikTok URL):</span>
                      </label>
                      <input
                        type="url"
                        value={socialLinks.tiktok}
                        onChange={(e) =>
                          setSocialLinks({ ...socialLinks, tiktok: e.target.value })
                        }
                        placeholder="https://tiktok.com/@slyshop.bd"
                        className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg focus:border-[#8C6D28]"
                        required
                      />
                      <p className="text-[11px] text-stone-400 mt-1">
                        ভিজিটররা ফুটারে টিকটক আইকনে ক্লিক করলে এই লিংকে চলে যাবে।
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#8C6D28] hover:bg-[#73581E] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-2"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>সোশ্যাল মিডিয়া লিংক সংরক্ষণ করুন</span>
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 7: TRASH & RESTORE */}
              {activeTab === "trash" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif-luxury text-2xl font-bold text-red-800">
                        ট্র্যাশ বিন (Trash & Restore)
                      </h3>
                      <p className="text-xs text-stone-500">
                        ডিলিট করা অর্ডার ও পণ্য এখানে জমা থাকে। চাইলে রিস্টোর বা চিরতরে মুছে ফেলা যায়।
                      </p>
                    </div>

                    {trashData.orders.length > 0 && (
                      <button
                        onClick={handleRestoreAllOrders}
                        className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>সব অর্ডার রিস্টোর করুন (Restore All)</span>
                      </button>
                    )}
                  </div>

                  {/* Trashed Orders */}
                  <div className="bg-white rounded-2xl border border-stone-200 p-4">
                    <h4 className="font-bold text-sm text-stone-800 mb-3">
                      ট্র্যাশে থাকা অর্ডার ({trashData.orders.length})
                    </h4>
                    {trashData.orders.length === 0 ? (
                      <p className="text-xs text-stone-400 py-4 text-center">
                        ট্র্যাশে কোনো অর্ডার নেই
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {trashData.orders.map((o) => (
                          <div
                            key={o.id}
                            className="flex items-center justify-between p-3 bg-red-50/50 rounded-xl border border-red-100 text-xs"
                          >
                            <div>
                              <span className="font-bold text-stone-800">
                                #{o.orderNumber} — {o.customerName} ({o.phone})
                              </span>
                              <span className="block text-stone-500 text-[11px]">
                                {o.productName} • {formatPrice(o.totalAmount)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleRestoreOrder(o.id)}
                                className="px-3 py-1 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 flex items-center gap-1"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>রিস্টোর</span>
                              </button>
                              <button
                                onClick={() => handlePermanentDeleteOrder(o.id)}
                                className="px-3 py-1 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 flex items-center gap-1"
                              >
                                <Trash className="w-3 h-3" />
                                <span>চিরতরে ডিলিট</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Trashed Products */}
                  <div className="bg-white rounded-2xl border border-stone-200 p-4">
                    <h4 className="font-bold text-sm text-stone-800 mb-3">
                      ট্র্যাশে থাকা পণ্য ({trashData.products.length})
                    </h4>
                    {trashData.products.length === 0 ? (
                      <p className="text-xs text-stone-400 py-4 text-center">
                        ট্র্যাশে কোনো পণ্য নেই
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {trashData.products.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between p-3 bg-red-50/50 rounded-xl border border-red-100 text-xs"
                          >
                            <div className="flex items-center gap-2">
                              <img
                                src={p.images[0]}
                                alt=""
                                className="w-10 h-12 object-cover rounded-md"
                              />
                              <div>
                                <span className="font-bold text-stone-800">{p.name}</span>
                                <span className="block text-stone-500 text-[11px]">
                                  {p.category} • {formatPrice(p.offerPrice)}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleRestoreProduct(p.id)}
                                className="px-3 py-1 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 flex items-center gap-1"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>রিস্টোর</span>
                              </button>
                              <button
                                onClick={() => handlePermanentDeleteProduct(p.id)}
                                className="px-3 py-1 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 flex items-center gap-1"
                              >
                                <Trash className="w-3 h-3" />
                                <span>চিরতরে ডিলিট</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </main>
          </div>
        )}
      </div>

      {/* Product Add / Edit Modal */}
      {isProductModalOpen && editingProduct && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto border border-[#E8DEC8]">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 mb-4">
              <h3 className="font-serif-luxury text-xl font-bold text-[#2C2117]">
                {editingProduct.id ? "পণ্য এডিট করুন" : "নতুন পণ্য যুক্ত করুন"}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 rounded-full hover:bg-stone-100"
              >
                <X className="w-5 h-5 text-stone-600" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">পণ্যের নাম:</label>
                <input
                  type="text"
                  value={editingProduct.name || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  placeholder="যেমন: রয়েল আইভরি হ্যান্ডক্রাফটেড গোল্ডেন পাঞ্জাবি"
                  className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">ক্যাটেগরি:</label>
                  <select
                    value={editingProduct.category || "ছেলেদের"}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as any,
                      })
                    }
                    className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                  >
                    <option value="ছেলেদের">ছেলেদের</option>
                    <option value="মেয়েদের">মেয়েদের</option>
                    <option value="বাচ্চাদের">বাচ্চাদের</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">স্টক পরিমাণ:</label>
                  <input
                    type="number"
                    value={editingProduct.stock ?? 10}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        stock: Number(e.target.value),
                      })
                    }
                    className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                    min="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">আগের দাম (Old Price):</label>
                  <input
                    type="number"
                    value={editingProduct.oldPrice || ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        oldPrice: Number(e.target.value),
                      })
                    }
                    placeholder="3500"
                    className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">অফার মূল্য (Offer Price):</label>
                  <input
                    type="number"
                    value={editingProduct.offerPrice || ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        offerPrice: Number(e.target.value),
                      })
                    }
                    placeholder="2650"
                    className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">পণ্যের বিবরণ:</label>
                <textarea
                  value={editingProduct.description || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, description: e.target.value })
                  }
                  rows={3}
                  className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                  placeholder="ফেব্রিক কোয়ালিটি, ডিজাইন ও ব্যবহারের উপযোগীতার বিবরণ..."
                  required
                />
              </div>

              {/* Multiple Images Upload & Management */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-stone-700">
                    পণ্যের ছবি (কমপক্ষে ৩টি ছবি যুক্ত করুন):
                  </label>
                  <label className="text-[11px] font-semibold text-[#8C6D28] hover:underline cursor-pointer flex items-center gap-1">
                    <Upload className="w-3 h-3" />
                    <span>নতুন ছবি আপলোড</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e, (url) => {
                          const imgs = editingProduct.images ? [...editingProduct.images, url] : [url];
                          setEditingProduct({ ...editingProduct, images: imgs });
                        })
                      }
                    />
                  </label>
                </div>

                <div className="space-y-1.5">
                  {(editingProduct.images || []).map((imgUrl, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <img src={imgUrl} alt="" className="w-8 h-10 object-cover rounded border" />
                      <input
                        type="text"
                        value={imgUrl}
                        onChange={(e) => {
                          const copy = [...(editingProduct.images || [])];
                          copy[i] = e.target.value;
                          setEditingProduct({ ...editingProduct, images: copy });
                        }}
                        className="flex-1 p-2 text-xs border border-stone-300 rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const copy = (editingProduct.images || []).filter((_, idx) => idx !== i);
                          setEditingProduct({ ...editingProduct, images: copy });
                        }}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-md"
                      >
                        ✕
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      const copy = editingProduct.images ? [...editingProduct.images, ""] : [""];
                      setEditingProduct({ ...editingProduct, images: copy });
                    }}
                    className="text-[11px] font-semibold text-[#8C6D28] hover:underline pt-1 block"
                  >
                    + আরও ইমেজ লিংক যোগ করুন
                  </button>
                </div>
              </div>

              {/* Colors */}
              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  রং তালিকা (কমা দিয়ে আলাদা করুন):
                </label>
                <input
                  type="text"
                  value={(editingProduct.colors || []).join(", ")}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      colors: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  placeholder="আইভরি হোয়াইট, রয়াল গোল্ড, ক্রিম বেজ"
                  className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                />
              </div>

              {/* Sizes */}
              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  সাইজ তালিকা (কমা দিয়ে আলাদা করুন):
                </label>
                <input
                  type="text"
                  value={(editingProduct.sizes || []).join(", ")}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      sizes: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  placeholder="M, L, XL, XXL"
                  className="w-full p-2.5 text-xs bg-white border border-stone-300 rounded-lg"
                />
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 border border-stone-300 text-stone-700 font-semibold rounded-xl"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#8C6D28] text-white font-bold rounded-xl hover:bg-[#73581E]"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Edit Modal */}
      {editingCategory && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl border border-[#E8DEC8]">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 mb-4">
              <h3 className="font-serif-luxury text-lg font-bold text-[#2C2117]">
                ক্যাটেগরি এডিট: {editingCategory.name}
              </h3>
              <button onClick={() => setEditingCategory(null)} className="p-1">
                <X className="w-5 h-5 text-stone-600" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">ট্যাগলাইন:</label>
                <input
                  type="text"
                  value={editingCategory.tagline}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, tagline: e.target.value })
                  }
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">ছবির URL:</label>
                <input
                  type="text"
                  value={editingCategory.imageUrl}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, imageUrl: e.target.value })
                  }
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-lg mb-2"
                  required
                />

                <label className="px-3 py-1.5 bg-[#FAF4E6] text-[#8C6D28] border border-[#D5C29D] rounded-lg font-semibold cursor-pointer hover:bg-[#F2E5C9] inline-flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>নতুন ছবি আপলোড</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e, (url) =>
                        setEditingCategory({ ...editingCategory, imageUrl: url })
                      )
                    }
                  />
                </label>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="px-4 py-2 border border-stone-300 rounded-xl"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#8C6D28] text-white font-bold rounded-xl"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

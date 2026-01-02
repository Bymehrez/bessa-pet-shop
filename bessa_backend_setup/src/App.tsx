import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Home } from "./components/Home";
import { Shop } from "./components/Shop";
import { Cart } from "./components/Cart";
import { Profile } from "./components/Profile";
import { Home as HomeIcon, ShoppingBag, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { Toaster } from "sonner";

function App() {
  const [activeTab, setActiveTab] = useState<"home" | "shop" | "cart" | "profile">("home");
  const cartCount = useQuery(api.cart.getCount);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-purple-50">
      <Toaster position="top-center" richColors />
      <div className="pb-20">
        {/* Logo Header */}
        <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-orange-100 shadow-sm">
          <div className="max-w-2xl mx-auto px-6 py-3 flex justify-center">
            <img 
              src="https://polished-pony-114.convex.cloud/api/storage/b05e807d-efc2-4d5e-b5bc-80812eaf36d7" 
              alt="BESSA Pet Shop Logo" 
              className="h-16 object-contain"
            />
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          {activeTab === "home" && <Home />}
          {activeTab === "shop" && <Shop />}
          {activeTab === "cart" && <Cart />}
          {activeTab === "profile" && <Profile />}
        </div>

        <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-orange-100 shadow-2xl">
          <div className="max-w-2xl mx-auto px-6 py-3">
            <div className="flex justify-around items-center">
              <button
                onClick={() => setActiveTab("home")}
                className={`flex flex-col items-center gap-1 transition-all ${
                  activeTab === "home" ? "text-orange-600" : "text-gray-400"
                }`}
              >
                <HomeIcon className={`w-6 h-6 ${activeTab === "home" ? "scale-110" : ""}`} />
                <span className="text-xs font-medium">Home</span>
              </button>

              <button
                onClick={() => setActiveTab("shop")}
                className={`flex flex-col items-center gap-1 transition-all ${
                  activeTab === "shop" ? "text-orange-600" : "text-gray-400"
                }`}
              >
                <ShoppingBag className={`w-6 h-6 ${activeTab === "shop" ? "scale-110" : ""}`} />
                <span className="text-xs font-medium">Shop</span>
              </button>

              <button
                onClick={() => setActiveTab("cart")}
                className={`flex flex-col items-center gap-1 transition-all relative ${
                  activeTab === "cart" ? "text-orange-600" : "text-gray-400"
                }`}
              >
                <div className="relative">
                  <ShoppingCart className={`w-6 h-6 ${activeTab === "cart" ? "scale-110" : ""}`} />
                  {cartCount !== undefined && cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium">Cart</span>
              </button>

              <button
                onClick={() => setActiveTab("profile")}
                className={`flex flex-col items-center gap-1 transition-all ${
                  activeTab === "profile" ? "text-orange-600" : "text-gray-400"
                }`}
              >
                <User className={`w-6 h-6 ${activeTab === "profile" ? "scale-110" : ""}`} />
                <span className="text-xs font-medium">Profile</span>
              </button>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default App;

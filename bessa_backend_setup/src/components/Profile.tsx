import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { motion } from "framer-motion";
import { User, Heart, Package, ShoppingBag } from "lucide-react";
import { SignOutButton } from "../SignOutButton";
import { useState } from "react";
import { OrderTracking } from "./OrderTracking";
import { Id } from "../../convex/_generated/dataModel";

export function Profile() {
  const user = useQuery(api.auth.loggedInUser);
  const pets = useQuery(api.pets.list);
  const orders = useQuery(api.orders.list);
  const [selectedOrderId, setSelectedOrderId] = useState<Id<"orders"> | null>(null);

  if (user === undefined || pets === undefined || orders === undefined) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
      </div>
    );
  }

  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="px-6 py-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-orange-500 to-rose-500 rounded-3xl p-6 text-white shadow-xl"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <User className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user?.name || "Pet Parent"}</h2>
            <p className="text-white/90">{user?.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <Heart className="w-6 h-6 mx-auto mb-2" />
            <p className="text-2xl font-bold">{pets.length}</p>
            <p className="text-xs text-white/80">Pets</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <ShoppingBag className="w-6 h-6 mx-auto mb-2" />
            <p className="text-2xl font-bold">{orders.length}</p>
            <p className="text-xs text-white/80">Orders</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <Package className="w-6 h-6 mx-auto mb-2" />
            <p className="text-2xl font-bold">{totalSpent}</p>
            <p className="text-xs text-white/80">QAR Spent</p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold text-gray-800">My Orders</h3>
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-lg border border-orange-100">
            <Package className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-600">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order, index) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-5 shadow-lg border border-orange-100 cursor-pointer hover:shadow-xl transition-all"
                onClick={() => setSelectedOrderId(order._id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-gray-800">
                      Order #{order._id.slice(-6).toUpperCase()}
                    </h4>
                    <p className="text-sm text-gray-600">{order.items.length} items</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : order.status === "processing"
                          ? "bg-blue-100 text-blue-800"
                          : order.status === "shipped"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-green-100 text-green-800"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-orange-600 font-bold text-lg">{order.total} QAR</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                    {order.paymentMethod === "cod" ? "Cash on Delivery" : 
                     order.paymentMethod === "card" ? "Card Payment" : "Online Payment"}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">{order.shippingAddress}</p>
                <p className="text-xs text-orange-600 font-medium mt-2">Tap to track order →</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="pt-4">
        <SignOutButton />
      </div>

      {selectedOrderId && (
        <OrderTracking orderId={selectedOrderId} onClose={() => setSelectedOrderId(null)} />
      )}
    </div>
  );
}

import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { motion } from "framer-motion";
import { ShoppingCart, Trash2, Plus, Minus, Package } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export function Cart() {
  const cartItems = useQuery(api.cart.list);
  const updateQuantity = useMutation(api.cart.updateQuantity);
  const removeItem = useMutation(api.cart.remove);
  const createOrder = useMutation(api.orders.create);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [shippingAddress, setShippingAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  if (cartItems === undefined) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
      </div>
    );
  }

  const total = cartItems.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  const handleUpdateQuantity = async (cartItemId: any, newQuantity: number) => {
    try {
      await updateQuantity({ cartItemId, quantity: newQuantity });
      if (newQuantity === 0) {
        toast.success("Item removed from cart");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update quantity";
      toast.error(message);
    }
  };

  const handleRemove = async (cartItemId: any, productName: string) => {
    try {
      await removeItem({ cartItemId });
      toast.success(`${productName} removed from cart`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to remove item";
      toast.error(message);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckingOut(true);
    try {
      await createOrder({
        shippingAddress,
        phoneNumber,
        paymentMethod,
      });
      toast.success("Order placed successfully! 🎉");
      setShowCheckout(false);
      setShippingAddress("");
      setPhoneNumber("");
      setPaymentMethod("cod");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to place order";
      toast.error(message);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="px-6 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-orange-100 flex items-center justify-center">
            <ShoppingCart className="w-12 h-12 text-orange-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add some products to get started!</p>
        </motion.div>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="px-6 py-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <button
            onClick={() => setShowCheckout(false)}
            className="text-orange-600 font-medium mb-4"
          >
            ← Back to Cart
          </button>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Checkout</h2>
          <p className="text-gray-600">Complete your order</p>
        </motion.div>

        <form onSubmit={handleCheckout} className="space-y-4">
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-orange-100">
            <h3 className="font-bold text-gray-800 mb-4">Delivery Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shipping Address
                </label>
                <textarea
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  required
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                  placeholder="Enter your full address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
                  placeholder="+974 XXXX XXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Method
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-orange-300 transition-all">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-orange-500"
                    />
                    <div>
                      <p className="font-medium text-gray-800">Cash on Delivery</p>
                      <p className="text-xs text-gray-600">Pay when you receive your order</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-orange-300 transition-all">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-orange-500"
                    />
                    <div>
                      <p className="font-medium text-gray-800">Card Payment</p>
                      <p className="text-xs text-gray-600">Pay securely with your card</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-rose-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-medium">Total Amount</span>
              <span className="text-3xl font-bold">{total} QAR</span>
            </div>
            <button
              type="submit"
              disabled={isCheckingOut}
              className="w-full bg-white text-orange-600 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCheckingOut ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="px-6 py-6 space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Shopping Cart</h2>
        <p className="text-gray-600">{cartItems.length} items in your cart</p>
      </motion.div>

      <div className="space-y-3">
        {cartItems.map((item, index) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-3xl p-4 shadow-lg border border-orange-100"
          >
            <div className="flex gap-4">
              {item.product?.imageUrl ? (
                <img
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-2xl"
                />
              ) : (
                <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-rose-100 rounded-2xl flex items-center justify-center">
                  <Package className="w-8 h-8 text-orange-500" />
                </div>
              )}
              
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 mb-1 line-clamp-1">
                  {item.product?.name}
                </h3>
                <p className="text-orange-600 font-bold text-lg mb-2">
                  {item.product?.price} QAR
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
                    <button
                      onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <button
                    onClick={() => handleRemove(item._id, item.product?.name || "Item")}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-orange-500 to-rose-500 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-medium">Total</span>
          <span className="text-3xl font-bold">{total} QAR</span>
        </div>
        <button
          onClick={() => setShowCheckout(true)}
          className="w-full bg-white text-orange-600 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

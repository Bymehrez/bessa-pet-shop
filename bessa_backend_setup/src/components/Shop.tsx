import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Plus, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Id } from "../../convex/_generated/dataModel";

export function Shop() {
  const products = useQuery(api.products.list);
  const addToCart = useMutation(api.cart.add);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [addingToCart, setAddingToCart] = useState<Id<"products"> | null>(null);
  const [addedToCart, setAddedToCart] = useState<Set<Id<"products">>>(new Set());

  const categories = ["all", "food", "toys", "accessories", "health"];

  if (products === undefined) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
      </div>
    );
  }

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = async (productId: Id<"products">, productName: string) => {
    setAddingToCart(productId);
    try {
      await addToCart({ productId, quantity: 1 });
      setAddedToCart(prev => new Set(prev).add(productId));
      toast.success(`${productName} added to cart! 🛒`);
      
      // Reset the checkmark after 2 seconds
      setTimeout(() => {
        setAddedToCart(prev => {
          const newSet = new Set(prev);
          newSet.delete(productId);
          return newSet;
        });
      }, 2000);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to add to cart";
      toast.error(message);
    } finally {
      setAddingToCart(null);
    }
  };

  return (
    <div className="px-6 py-6 space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Pet Shop</h2>
        <p className="text-gray-600">Quality products for your pets</p>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
              selectedCategory === category
                ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg"
                : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300"
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-3xl overflow-hidden shadow-lg border border-orange-100 hover:shadow-xl transition-all hover:scale-105"
          >
            <div className="relative">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="w-full h-40 bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center">
                  <ShoppingCart className="w-12 h-12 text-orange-500" />
                </div>
              )}
              {product.featured && (
                <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  Featured
                </div>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
              <p className="text-xs text-gray-600 mb-2 line-clamp-2">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-orange-600 font-bold text-lg">{product.price} QAR</span>
                <button
                  onClick={() => handleAddToCart(product._id, product.name)}
                  disabled={!product.inStock || addingToCart === product._id}
                  className={`p-2 rounded-full shadow-lg transition-all ${
                    !product.inStock
                      ? "bg-gray-300 cursor-not-allowed"
                      : addedToCart.has(product._id)
                        ? "bg-green-500 text-white"
                        : "bg-gradient-to-r from-orange-500 to-rose-500 text-white hover:shadow-xl hover:scale-110"
                  }`}
                >
                  {addingToCart === product._id ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : addedToCart.has(product._id) ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No products found in this category</p>
        </div>
      )}
    </div>
  );
}

import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { motion } from "framer-motion";
import { Plus, Heart, ShoppingBag, Package, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { OrderTracking } from "./OrderTracking";
import { Id } from "../../convex/_generated/dataModel";

export function Home() {
  const user = useQuery(api.auth.loggedInUser);
  const pets = useQuery(api.pets.list);
  const orders = useQuery(api.orders.list);
  const featuredProducts = useQuery(api.products.listFeatured);
  const [showAddPet, setShowAddPet] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<Id<"orders"> | null>(null);

  const recentOrders = orders?.slice(0, 3) || [];

  if (pets === undefined || orders === undefined || featuredProducts === undefined) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="px-6 py-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h2 className="text-3xl font-bold text-gray-800">
          Hello, {user?.name || user?.email?.split("@")[0] || "Friend"}!
        </h2>
        <p className="text-gray-600">Welcome to BESSA Pet Shop</p>
        <p className="text-orange-600 font-semibold italic">Caring For Them, As They Care For Us</p>
      </motion.div>

      {recentOrders.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-orange-500 to-rose-500 rounded-3xl p-6 text-white shadow-xl cursor-pointer hover:shadow-2xl transition-all"
          onClick={() => setSelectedOrderId(recentOrders[0]._id)}
        >
          <div className="flex items-start gap-4">
            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
              <Truck className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">Recent Order</h3>
              <p className="text-white/90 text-sm">
                {recentOrders[0].items.length} items • {recentOrders[0].total} QAR
              </p>
              <p className="text-white/80 text-sm mt-2 capitalize">
                Status: {recentOrders[0].status}
              </p>
              <p className="text-white/90 text-xs mt-2 font-medium">Tap to track →</p>
            </div>
          </div>
        </motion.div>
      )}

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">My Pets</h3>
          <button
            onClick={() => setShowAddPet(true)}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-full font-medium shadow-lg hover:bg-orange-600 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            Add Pet
          </button>
        </div>

        {pets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 text-center shadow-lg border border-orange-100"
          >
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-orange-100 to-rose-100 rounded-full flex items-center justify-center">
              <Heart className="w-10 h-10 text-orange-500" />
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">No pets yet</h4>
            <p className="text-gray-600 mb-4">Add your first pet to personalize your shopping</p>
            <button
              onClick={() => setShowAddPet(true)}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Add Your First Pet
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {pets.map((pet, index) => (
              <PetCard key={pet._id} pet={pet} index={index} />
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-4">Featured Products</h3>
        <div className="grid grid-cols-2 gap-4">
          {featuredProducts.slice(0, 4).map((product, index) => (
            <FeaturedProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      </div>

      {showAddPet && <AddPetModal onClose={() => setShowAddPet(false)} />}
      {selectedOrderId && (
        <OrderTracking orderId={selectedOrderId} onClose={() => setSelectedOrderId(null)} />
      )}
    </div>
  );
}

function PetCard({ pet, index }: { pet: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-3xl p-4 shadow-lg border border-orange-100 hover:shadow-xl transition-all hover:scale-105"
    >
      <div className="w-full aspect-square bg-gradient-to-br from-orange-100 to-rose-100 rounded-2xl mb-3 flex items-center justify-center overflow-hidden">
        {pet.imageUrl ? (
          <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-4xl">{pet.type === "dog" ? "🐕" : pet.type === "cat" ? "🐈" : "🐾"}</span>
        )}
      </div>
      <h4 className="font-bold text-gray-800 text-lg">{pet.name}</h4>
      <p className="text-sm text-gray-600 capitalize">{pet.type}</p>
      {pet.breed && <p className="text-xs text-gray-500 mt-1">{pet.breed}</p>}
      {pet.age && <p className="text-xs text-orange-600 font-medium mt-1">{pet.age} years old</p>}
    </motion.div>
  );
}

function FeaturedProductCard({ product, index }: { product: any; index: number }) {
  const addToCart = useMutation(api.cart.add);

  const handleAddToCart = async () => {
    try {
      await addToCart({ productId: product._id, quantity: 1 });
      toast.success("Added to cart!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to add to cart");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-3xl overflow-hidden shadow-lg border border-orange-100"
    >
      <div className="relative">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-32 object-cover" />
        ) : (
          <div className="w-full h-32 bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center">
            <ShoppingBag className="w-10 h-10 text-orange-500" />
          </div>
        )}
      </div>
      <div className="p-3">
        <h4 className="font-bold text-gray-800 text-sm line-clamp-1">{product.name}</h4>
        <p className="text-orange-600 font-bold text-base mt-1">{product.price} QAR</p>
        <button
          onClick={handleAddToCart}
          className="w-full mt-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white py-2 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}

function AddPetModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("dog");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const createPet = useMutation(api.pets.create);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createPet({
        name,
        type,
        breed: breed || undefined,
        age: age ? parseInt(age) : undefined,
        imageUrl: imageUrl || undefined,
      });
      toast.success(`${name} has been added to your family!`);
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to add pet");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 30 }}
        className="bg-white rounded-t-3xl w-full p-6 max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Add New Pet</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pet Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              placeholder="e.g., Max, Luna"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pet Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
            >
              <option value="dog">Dog</option>
              <option value="cat">Cat</option>
              <option value="bird">Bird</option>
              <option value="rabbit">Rabbit</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Breed (Optional)</label>
            <input
              type="text"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              placeholder="e.g., Golden Retriever"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Age (Optional)</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              placeholder="Age in years"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Photo URL (Optional)</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
              placeholder="https://example.com/pet-photo.jpg"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-full font-semibold hover:bg-gray-200 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Add Pet
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

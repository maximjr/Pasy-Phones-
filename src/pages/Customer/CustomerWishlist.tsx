import { Heart, Search, Filter, ShoppingBag, Trash2, Shield, RotateCcw } from "lucide-react";
import CustomerModule from "../../components/Customer/CustomerModule";
import { Button } from "../../components/ui/Button";
import { products } from "../../data/mockData";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ProductCard from "../../components/ProductCard";

export default function CustomerWishlist() {
  const [wishlistItems, setWishlistItems] = useState(products.slice(0, 4));

  const handleRemove = (id: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <CustomerModule 
      title="Wishlist" 
      description="Items you've saved for later" 
      icon={<Heart className="h-6 w-6 text-red-600" />}
    >
      <div className="flex justify-between items-center mb-8">
        <div className="text-gray-500 font-medium">
          <span className="font-bold text-gray-900">{wishlistItems.length}</span> items saved
        </div>
        <div className="relative w-full sm:w-auto hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search wishlist..." 
            className="w-full sm:w-64 bg-white border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          />
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {wishlistItems.map((product, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                key={product.id}
                className="bg-white rounded-3xl border border-border p-5 flex gap-5 hover:shadow-md transition-shadow relative group"
              >
                <button 
                  onClick={() => handleRemove(product.id)}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500 border border-border z-10 hover:border-red-200 hover:bg-red-50"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <Link to={`/product/${product.id}`} className="w-28 h-28 bg-gray-50 rounded-2xl border border-border p-2 shrink-0 flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
                </Link>
                <div className="flex flex-col justify-between flex-1 py-1">
                  <div>
                    <h3 className="font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-1">{product.brand}</p>
                    <div className="font-mono font-bold text-gray-900 mt-2">${product.price.toFixed(2)}</div>
                  </div>
                  <Button variant="primary" size="sm" className="w-full rounded-xl mt-3 h-9 shadow-sm text-xs font-bold shadow-primary/10 hover:scale-[1.02] transition-transform">
                    <ShoppingBag className="h-3 w-3 mr-1.5" /> Add to Cart
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center text-center py-20 bg-gray-50/50 rounded-3xl border border-dashed border-border"
          >
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-border">
              <Heart className="h-8 w-8 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-8 max-w-sm">Save your favorite items here to purchase them later or share them with friends.</p>
            <Link to="/shop">
              <Button variant="primary" className="rounded-full px-8 font-bold shadow-xl shadow-primary/20">
                Explore Products
              </Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </CustomerModule>
  );
}

import { motion, AnimatePresence } from "motion/react";
import { Search, X, TrendingUp, History } from "lucide-react";
import { useState, useEffect, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { products } from "../data/mockData";

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = query
    ? products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.brand.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
    : [];

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query) {
      navigate(`/shop?search=${query}`);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-white/90 backdrop-blur-xl flex flex-col"
        >
          <div className="mx-auto w-full max-w-4xl px-4 pt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-display font-bold">Search</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="relative mb-12">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" />
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for smartphones, accessories..." 
                className="w-full text-2xl md:text-4xl bg-transparent border-b-2 border-border pb-4 pl-14 focus:outline-none focus:border-primary transition-colors font-display placeholder:text-gray-300"
                autoFocus
              />
            </form>

            {!query && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">
                    <TrendingUp className="h-4 w-4" /> Trending Searches
                  </h3>
                  <ul className="space-y-3">
                    {["iPhone 15 Pro", "Samsung S24 Ultra", "Pasy X1 Pro", "Fast Chargers"].map(term => (
                      <li key={term}>
                        <button 
                          onClick={() => { setQuery(term); }}
                          className="text-lg hover:text-blue-600 transition-colors font-medium"
                        >
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">
                    <History className="h-4 w-4" /> Recent Searches
                  </h3>
                  <ul className="space-y-3">
                    {["Wireless earbuds", "Nothing Phone"].map(term => (
                      <li key={term}>
                        <button 
                          onClick={() => { setQuery(term); }}
                          className="text-lg text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {query && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-6">
                  Products ({searchResults.length})
                </h3>
                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {searchResults.map(product => (
                      <Link 
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={onClose}
                        className="group block"
                      >
                        <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-3 border border-border">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <h4 className="font-medium group-hover:text-blue-600 transition-colors">{product.name}</h4>
                        <p className="text-sm text-gray-500 font-mono">${product.price}</p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    No results found for "{query}". Try checking your spelling or use more general terms.
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

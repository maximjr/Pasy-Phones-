import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products, brands, categories } from "../data/mockData";
import ProductCard from "../components/ProductCard";
import { SlidersHorizontal, ChevronDown, X, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../components/ui/Button";
import { cn } from "../lib/utils";
import { Helmet } from "react-helmet-async";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  
  const categoryFilter = searchParams.get("category");
  const brandFilter = searchParams.get("brand");
  const trendingFilter = searchParams.get("trending");

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (categoryFilter) result = result.filter(p => p.category === categoryFilter);
    if (brandFilter) result = result.filter(p => p.brand === brandFilter);
    if (trendingFilter === "true") result = result.filter(p => p.isTrending);
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    return result;
  }, [categoryFilter, brandFilter, trendingFilter, priceRange]);

  const updateParam = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const activeFiltersCount = [categoryFilter, brandFilter].filter(Boolean).length;

  return (
    <div className="bg-background min-h-screen pt-8 pb-32">
      <Helmet>
        <title>Shop | PASSY PHONES</title>
        <meta name="description" content="Shop the best electronics and smartphones at PASSY PHONES." />
      </Helmet>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-8 border-b border-border">
          <div>
            <nav className="flex text-xs font-medium text-gray-500 mb-4 uppercase tracking-widest" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-2">
                <li><a href="/" className="hover:text-primary">Home</a></li>
                <li><span className="mx-1">/</span></li>
                <li aria-current="page" className="text-gray-900">Shop</li>
              </ol>
            </nav>
            <h1 className="text-5xl font-display font-bold tracking-tight mb-2">
              {categoryFilter ? categoryFilter : "All Products"}
            </h1>
            <p className="text-gray-500 text-lg">Showing {filteredProducts.length} results</p>
          </div>
          <div className="flex items-center gap-4 mt-8 md:mt-0">
            <button 
              className="lg:hidden flex items-center gap-2 border border-border px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm"
              onClick={() => setIsMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters {activeFiltersCount > 0 && <span className="bg-primary text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] ml-1">{activeFiltersCount}</span>}
            </button>
            <div className="flex items-center gap-3 border border-border px-5 py-2.5 rounded-full text-sm font-medium hover:border-black cursor-pointer transition-colors shadow-sm bg-white">
              <span className="text-gray-500">Sort by:</span> <span className="font-bold text-gray-900">Featured</span> <ChevronDown className="h-4 w-4 text-gray-500" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-12">
            <div>
              <h3 className="font-semibold mb-5 text-sm uppercase tracking-widest text-gray-900">Categories</h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <button 
                    onClick={() => updateParam("category", null)}
                    className={`flex items-center justify-between w-full hover:text-primary transition-colors ${!categoryFilter ? 'font-bold text-primary' : 'text-gray-600 font-medium'}`}
                  >
                    <span>All Products</span>
                    {!categoryFilter && <Check className="h-4 w-4" />}
                  </button>
                </li>
                {categories.map(c => (
                  <li key={c}>
                    <button 
                      onClick={() => updateParam("category", c)}
                      className={`flex items-center justify-between w-full hover:text-primary transition-colors ${categoryFilter === c ? 'font-bold text-primary' : 'text-gray-600 font-medium'}`}
                    >
                      <span>{c}</span>
                      {categoryFilter === c && <Check className="h-4 w-4" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pt-8 border-t border-border">
              <h3 className="font-semibold mb-5 text-sm uppercase tracking-widest text-gray-900">Brands</h3>
              <ul className="space-y-4 text-sm">
                 <li>
                  <button 
                    onClick={() => updateParam("brand", null)}
                    className={`flex items-center justify-between w-full hover:text-primary transition-colors ${!brandFilter ? 'font-bold text-primary' : 'text-gray-600 font-medium'}`}
                  >
                    <span>All Brands</span>
                    {!brandFilter && <Check className="h-4 w-4" />}
                  </button>
                </li>
                {brands.map(b => (
                  <li key={b}>
                    <button 
                      onClick={() => updateParam("brand", b)}
                      className={`flex items-center justify-between w-full hover:text-primary transition-colors ${brandFilter === b ? 'font-bold text-primary' : 'text-gray-600 font-medium'}`}
                    >
                      <span>{b}</span>
                      {brandFilter === b && <Check className="h-4 w-4" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-border">
              <h3 className="font-semibold mb-5 text-sm uppercase tracking-widest text-gray-900">Price Range</h3>
              <div className="space-y-6">
                <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  step="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full accent-primary" 
                />
                <div className="flex items-center justify-between">
                  <div className="border border-border rounded-xl px-4 py-2 bg-gray-50 font-mono text-sm">
                    $0
                  </div>
                  <span className="text-gray-400">-</span>
                  <div className="border border-border rounded-xl px-4 py-2 bg-gray-50 font-mono text-sm">
                    ${priceRange[1]}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="py-32 text-center bg-gray-50 rounded-3xl border border-border mt-8">
                <h3 className="text-2xl font-display font-bold mb-3">No products found</h3>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">We couldn't find any products matching your current filters. Try adjusting your criteria.</p>
                <Button 
                  variant="outline"
                  onClick={() => { setSearchParams({}); setPriceRange([0, 2000]); }}
                  className="rounded-full h-12 px-8"
                >
                  Clear all filters
                </Button>
              </div>
            )}
            
            {filteredProducts.length > 0 && (
              <div className="mt-20 text-center">
                <p className="text-sm font-medium text-gray-500 mb-6">Showing {filteredProducts.length} of {filteredProducts.length} products</p>
                <div className="w-64 h-1 bg-gray-200 mx-auto rounded-full overflow-hidden mb-8">
                  <div className="w-full h-full bg-primary rounded-full"></div>
                </div>
                <Button variant="outline" className="rounded-full h-12 px-10 border-gray-300">
                  Load More
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setIsMobileFiltersOpen(false)}
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 left-0 w-full max-w-[320px] bg-white shadow-2xl z-50 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-xl font-display font-bold">Filters</h2>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-10">
                <div>
                  <h3 className="font-semibold mb-4 text-sm uppercase tracking-widest text-gray-900">Categories</h3>
                  <ul className="space-y-4">
                    <li><button onClick={() => { updateParam("category", null); setIsMobileFiltersOpen(false); }} className={cn("text-left w-full", !categoryFilter ? 'font-bold text-primary' : 'font-medium text-gray-600')}>All Products</button></li>
                    {categories.map(c => (
                      <li key={c}><button onClick={() => { updateParam("category", c); setIsMobileFiltersOpen(false); }} className={cn("text-left w-full", categoryFilter === c ? 'font-bold text-primary' : 'font-medium text-gray-600')}>{c}</button></li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-border">
                  <h3 className="font-semibold mb-4 text-sm uppercase tracking-widest text-gray-900">Brands</h3>
                  <ul className="space-y-4">
                    <li><button onClick={() => { updateParam("brand", null); setIsMobileFiltersOpen(false); }} className={cn("text-left w-full", !brandFilter ? 'font-bold text-primary' : 'font-medium text-gray-600')}>All Brands</button></li>
                    {brands.map(b => (
                      <li key={b}><button onClick={() => { updateParam("brand", b); setIsMobileFiltersOpen(false); }} className={cn("text-left w-full", brandFilter === b ? 'font-bold text-primary' : 'font-medium text-gray-600')}>{b}</button></li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="p-6 border-t border-border bg-gray-50">
                <Button variant="primary" className="w-full h-12 rounded-xl" onClick={() => setIsMobileFiltersOpen(false)}>
                  Show {filteredProducts.length} Results
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useParams, Link } from "react-router-dom";
import { products } from "../data/mockData";
import { useState, useEffect } from "react";
import { Star, Shield, Truck, RotateCcw, Plus, Minus, Heart, Calculator, Cuboid, Check, ChevronDown, ShoppingBag, Bell, ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import ProductCard from "../components/ProductCard";
import { Button } from "../components/ui/Button";
import { Helmet } from "react-helmet-async";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "");
  const [selectedStorage, setSelectedStorage] = useState(product.storage?.[0] || "");
  const [selectedRam, setSelectedRam] = useState(product.ram?.[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [showStickyPanel, setShowStickyPanel] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const images = product.gallery || [product.image, product.hoverImage || product.image];
  const isOutOfStock = product.availability === 'Out of Stock';
  
  // Mock frequently bought together
  const accessory = products.find(p => product.accessories?.includes(p.id)) || products.find(p => p.category === "Accessories");

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyPanel(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle mouse move for zoom effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (zoomLevel > 1) {
      const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * 100;
      const y = ((e.clientY - top) / height) * 100;
      setMousePosition({ x, y });
    }
  };

  const toggleZoom = () => {
    setZoomLevel(zoomLevel === 1 ? 2.5 : 1);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-background pt-8 pb-32 md:pb-24 relative">
      <Helmet>
        <title>{product.name} | PASSY PHONES</title>
        <meta name="description" content={product.description || `Buy ${product.name} at PASSY PHONES.`} />
        {product.image && <meta property="og:image" content={product.image} />}
      </Helmet>
      {/* Lightbox / Fullscreen Viewer */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-12"
          >
            <button 
              onClick={() => setIsFullscreen(false)} 
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
            >
              <X className="h-6 w-6" />
            </button>
            
            <button 
              onClick={prevImage} 
              className="absolute left-4 sm:left-12 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            
            <button 
              onClick={nextImage} 
              className="absolute right-4 sm:right-12 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            <motion.div 
              layoutId="product-image"
              className="relative w-full max-w-5xl aspect-square sm:aspect-video flex items-center justify-center"
            >
              <img 
                src={images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-contain drop-shadow-2xl brightness-110" 
              />
            </motion.div>
            
            {/* Lightbox Thumbnails */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 overflow-x-auto max-w-[90vw] p-2 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10">
              {images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "w-16 h-16 rounded-xl overflow-hidden bg-white/10 transition-all shrink-0",
                    activeImage === i ? "border-2 border-white ring-2 ring-white/30" : "border border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Purchase Panel */}
      <AnimatePresence>
        {showStickyPanel && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-[4rem] md:bottom-auto md:top-16 left-0 right-0 bg-white/90 backdrop-blur-xl border-t md:border-t-0 md:border-b border-border z-40 py-3 px-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] md:shadow-sm transition-all"
          >
            <div className="mx-auto max-w-7xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl hidden md:flex items-center justify-center p-1 border border-border">
                  <img src={images[0]} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm line-clamp-1">{product.name}</h3>
                  <div className="text-xs text-gray-500 font-mono font-medium">${product.price}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {isOutOfStock ? (
                  <Button variant="outline" size="sm" className="rounded-full shadow-lg h-10 px-6 md:px-8 border-gray-300">
                    <Bell className="h-4 w-4 md:mr-2" />
                    <span className="hidden md:inline">Notify Me</span>
                  </Button>
                ) : (
                  <Button variant="primary" size="sm" className="rounded-full shadow-lg shadow-primary/20 h-10 px-6 md:px-8">
                    <ShoppingBag className="h-4 w-4 md:mr-2" />
                    <span className="hidden md:inline">Add to Cart</span>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            </li>
            <li>
              <div className="flex items-center">
                <span className="mx-2">/</span>
                <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
              </div>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <span className="mx-2">/</span>
                <span className="text-primary font-medium truncate max-w-[200px]">{product.name}</span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Images & AR */}
          <div className="space-y-4 lg:sticky lg:top-24 h-fit">
            <motion.div 
              layoutId="product-image"
              onMouseMove={handleMouseMove}
              onClick={toggleZoom}
              className={cn(
                "aspect-square bg-gray-50/50 rounded-[2.5rem] overflow-hidden relative group border border-border shadow-inner cursor-zoom-in",
                zoomLevel > 1 && "cursor-zoom-out"
              )}
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={images[activeImage]} 
                  alt={product.name} 
                  style={{
                    transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                    scale: zoomLevel
                  }}
                  className={cn(
                    "w-full h-full object-contain p-12 mix-blend-multiply transition-[scale] duration-300 ease-out", 
                    isOutOfStock ? "opacity-50 grayscale-[50%]" : "opacity-100"
                  )}
                />
              </AnimatePresence>
              {isOutOfStock && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-black/80 text-white px-6 py-2 rounded-full font-bold tracking-widest uppercase text-sm backdrop-blur-md">
                    Out of Stock
                  </div>
                </div>
              )}
              
              {/* Zoom In & Fullscreen Controls */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-3 z-10">
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsFullscreen(true); }}
                  className="flex items-center gap-2 bg-white/90 backdrop-blur-md p-3 rounded-full text-sm font-semibold shadow-xl border border-border hover:bg-white transition-all hover:scale-105"
                  title="View Fullscreen"
                >
                  <ZoomIn className="h-5 w-5 text-gray-700" />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); /* AR mock */ }}
                  className="flex items-center gap-2 bg-white/90 backdrop-blur-md p-3 rounded-full text-sm font-semibold shadow-xl border border-border hover:bg-white transition-all hover:scale-105"
                  title="View in 3D"
                >
                  <Cuboid className="h-5 w-5 text-gray-700" />
                </button>
              </div>
            </motion.div>
            <div className="flex gap-4 overflow-x-auto pb-4 pt-2 px-1 snap-x no-scrollbar">
              {images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden bg-gray-50 border-2 transition-all shrink-0 snap-start",
                    activeImage === i ? "border-primary shadow-lg scale-105" : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
                  )}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-contain p-2 mix-blend-multiply" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400">{product.brand}</p>
                {isOutOfStock ? (
                  <span className="text-xs font-bold text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full uppercase tracking-wider">Out of Stock</span>
                ) : product.availability === 'In Stock' ? (
                  <span className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50/80 border border-green-200/80 px-3 py-1 rounded-full uppercase tracking-wider"><Check className="h-3 w-3" strokeWidth={3} /> In Stock</span>
                ) : (
                  <span className="text-xs font-bold text-orange-700 bg-orange-50/80 border border-orange-200/80 px-3 py-1 rounded-full uppercase tracking-wider">Limited Stock</span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6 leading-[1.05] text-gray-900">{product.name}</h1>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={cn("h-5 w-5", i < Math.floor(product.rating) ? "fill-current" : "fill-transparent text-gray-200")} />
                    ))}
                  </div>
                  <span className="text-base font-bold text-gray-900 ml-1">{product.rating}</span>
                </div>
                <span className="text-sm text-gray-400 font-medium">|</span>
                <span className="text-sm text-gray-600 underline underline-offset-4 cursor-pointer hover:text-primary transition-colors font-medium">{product.reviews} reviews</span>
              </div>
            </div>

            <p className="text-gray-500 mb-10 leading-[1.8] text-lg font-normal max-w-2xl">
              {product.description || "Experience premium technology with cutting-edge features and stunning design."}
            </p>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-5xl md:text-6xl font-mono font-bold tracking-tighter text-gray-900">${product.price}</span>
              {product.oldPrice && (
                <span className="text-2xl text-gray-400 line-through font-mono font-medium">${product.oldPrice}</span>
              )}
            </div>
            
            {/* Installment Estimator */}
            {product.installmentAvailable && (
              <div className="flex items-center gap-3 text-sm text-gray-700 bg-blue-50/50 p-5 rounded-2xl border border-blue-100 mb-10 w-fit">
                <Calculator className="h-5 w-5 text-blue-600" />
                <span>Or <span className="font-bold text-gray-900">${Math.round(product.price / 24)}/mo</span> for 24 months.</span>
                <a href="#" className="text-blue-600 hover:underline font-bold">Learn how</a>
              </div>
            )}

            {/* Configurator */}
            <div className={cn("space-y-10 mb-10 border-y border-border py-10", isOutOfStock ? "opacity-50 pointer-events-none grayscale-[20%]" : "")}>
              {product.colors && product.colors.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-5 flex items-center justify-between text-gray-900">
                    <span>Color <span className="text-gray-300 mx-2">|</span> <span className="text-gray-900 font-bold">{selectedColor}</span></span>
                  </h3>
                  <div className="flex gap-4">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          "w-14 h-14 rounded-full border-2 transition-all shadow-sm ring-offset-4 ring-2",
                          selectedColor === color ? "border-white ring-primary scale-110 shadow-md" : "border-white ring-transparent hover:scale-110 hover:shadow-md"
                        )}
                        style={{ backgroundColor: color }}
                        aria-label={`Select ${color}`}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}

              {product.storage && product.storage.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-5 text-gray-900">Storage Capacity</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {product.storage.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedStorage(size)}
                        className={cn(
                          "py-4 px-4 rounded-2xl border-2 transition-all font-mono text-sm font-bold",
                          selectedStorage === size 
                            ? "border-primary bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]" 
                            : "border-border hover:border-black text-gray-600 bg-white hover:bg-gray-50"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.ram && product.ram.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-5 text-gray-900">Memory (RAM)</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {product.ram.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedRam(size)}
                        className={cn(
                          "py-3 px-4 rounded-2xl border-2 transition-all font-mono text-sm font-bold",
                          selectedRam === size 
                            ? "border-primary bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]" 
                            : "border-border hover:border-black text-gray-600 bg-white hover:bg-gray-50"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Trade In Upsell */}
              {product.tradeInEligible && (
                <div className="bg-gradient-to-r from-blue-50/50 to-indigo-50/50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer">
                  <RotateCcw className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Save up to $600 with Trade-In</h4>
                    <p className="text-sm text-gray-600 mb-3 leading-relaxed">Get credit toward your new device when you trade in an eligible smartphone.</p>
                    <span className="text-sm font-bold text-blue-600 hover:underline">Get an estimate →</span>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-12 mt-6">
              {isOutOfStock ? (
                <div className="w-full flex-1 bg-gray-50 border border-border rounded-[2rem] p-6 shadow-inner">
                  <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <Bell className="h-5 w-5" /> Notify me when available
                  </h4>
                  <p className="text-sm text-gray-500 mb-4">Leave your email and we'll let you know when this product is back in stock.</p>
                  <div className="flex gap-2">
                    <input type="email" placeholder="Your email address" className="flex-1 bg-white border border-border rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all" />
                    <Button variant="primary" className="rounded-xl px-6 font-bold whitespace-nowrap">Subscribe</Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center border-2 border-border rounded-full h-[4.5rem] bg-white px-2 shadow-sm w-full sm:w-auto">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-14 h-14 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors text-gray-500 hover:text-black"
                    >
                      <Minus className="h-5 w-5" />
                    </button>
                    <span className="w-12 text-center font-mono font-bold text-lg">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-14 h-14 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors text-gray-500 hover:text-black"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                  <Button variant="primary" className="flex-1 w-full sm:w-auto h-[4.5rem] rounded-full text-lg shadow-xl shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.02] transition-all font-bold">
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="icon" className="w-[4.5rem] h-[4.5rem] rounded-full shrink-0 border-2 border-border hover:border-black hover:bg-black hover:text-white transition-all group">
                    <Heart className="h-6 w-6 text-gray-400 group-hover:text-white transition-colors" />
                  </Button>
                </>
              )}
            </div>

            {/* Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 bg-gray-50/80 rounded-3xl border border-border backdrop-blur-sm">
              <div className="flex flex-col items-center text-center gap-3 p-2">
                <Truck className="h-7 w-7 text-gray-900" />
                <div>
                  <div className="text-sm font-bold text-gray-900">Free Shipping</div>
                  <div className="text-xs text-gray-500 mt-1">2-day delivery</div>
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-3 p-2">
                <RotateCcw className="h-7 w-7 text-gray-900" />
                <div>
                  <div className="text-sm font-bold text-gray-900">30-Day Returns</div>
                  <div className="text-xs text-gray-500 mt-1">No questions asked</div>
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-3 p-2">
                <Shield className="h-7 w-7 text-gray-900" />
                <div>
                  <div className="text-sm font-bold text-gray-900">{product.warranty ? "Premium Warranty" : "1-Year Warranty"}</div>
                  <div className="text-xs text-gray-500 mt-1">Included standard</div>
                </div>
              </div>
            </div>

          </div>
        </div>
        
        {/* Technical Specifications */}
        {product.specs && (
          <div className="mt-32 border-t border-border pt-24">
            <h2 className="text-4xl font-display font-bold mb-12 text-center">Technical Specifications</h2>
            <div className="max-w-4xl mx-auto">
              <div className="bg-white border border-border rounded-[2rem] overflow-hidden shadow-sm divide-y divide-border">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex flex-col sm:flex-row p-8 hover:bg-gray-50 transition-colors">
                    <div className="w-full sm:w-1/3 text-xs text-gray-500 font-bold mb-2 sm:mb-0 uppercase tracking-widest">{spec.name}</div>
                    <div className="w-full sm:w-2/3 text-base text-gray-900 font-medium">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FAQs */}
        {product.faqs && (
          <div className="mt-32 max-w-3xl mx-auto pt-24 border-t border-border">
            <h2 className="text-4xl font-display font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {product.faqs.map((faq, i) => (
                <div key={i} className="border border-border rounded-[2rem] bg-white overflow-hidden shadow-sm transition-all hover:shadow-md">
                  <button 
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    className="w-full text-left p-8 flex items-center justify-between font-bold text-lg focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={cn("h-6 w-6 text-gray-400 transition-transform duration-300", expandedFaq === i ? "rotate-180 text-black" : "")} />
                  </button>
                  <AnimatePresence>
                    {expandedFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-8 pt-0 text-gray-600 leading-relaxed border-t border-border/50 text-lg">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Customer Reviews Summary */}
        {product.productReviews && (
          <div className="mt-32 border-t border-border pt-24">
             <h2 className="text-4xl font-display font-bold mb-12 text-center">Customer Reviews</h2>
             <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-4 flex flex-col items-center justify-center text-center p-10 bg-gray-50 rounded-[2.5rem] border border-border">
                  <div className="text-7xl font-display font-bold mb-6">{product.rating}</div>
                  <div className="flex items-center text-yellow-500 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={cn("h-7 w-7", i < Math.floor(product.rating) ? "fill-current" : "fill-transparent text-gray-300")} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 font-bold">Based on {product.reviews} reviews</p>
                </div>
                <div className="md:col-span-8 space-y-8">
                  {product.productReviews.map(review => (
                    <div key={review.id} className="border-b border-border pb-8 last:border-0">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-bold text-lg">{review.userName}</div>
                          <div className="text-xs text-gray-500 mt-1">{review.date}</div>
                        </div>
                        <div className="flex items-center text-yellow-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={cn("h-4 w-4", i < review.rating ? "fill-current" : "fill-transparent text-gray-300")} />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 text-base leading-relaxed mt-4">{review.comment}</p>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        )}

        {/* Frequently Bought Together */}
        {accessory && (
          <div className="mt-32 border-t border-border pt-24">
            <h2 className="text-4xl font-display font-bold mb-12 text-center">Frequently Bought Together</h2>
            <div className="max-w-5xl mx-auto bg-gradient-to-br from-gray-50 to-white rounded-[3rem] p-10 md:p-16 border border-border shadow-sm flex flex-col md:flex-row items-center gap-10 md:gap-16">
              <div className="flex items-center gap-8 flex-1 w-full justify-center md:justify-start">
                <div className="w-36 h-36 md:w-48 md:h-48 bg-white rounded-3xl border border-border overflow-hidden shrink-0 shadow-sm p-6 relative">
                  <img src={images[0]} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="text-gray-300">
                  <Plus className="h-10 w-10" />
                </div>
                <div className="w-36 h-36 md:w-48 md:h-48 bg-white rounded-3xl border border-border overflow-hidden shrink-0 shadow-sm relative group p-6 cursor-pointer">
                  <Link to={`/product/${accessory.id}`} className="absolute inset-0 z-10" />
                  <img src={accessory.image} alt={accessory.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                </div>
              </div>
              <div className="md:w-1/3 w-full text-center md:text-left flex flex-col items-center md:items-start border-t md:border-t-0 md:border-l border-border pt-10 md:pt-0 md:pl-12">
                <h3 className="font-bold text-xl mb-3">{product.name} + {accessory.name}</h3>
                <p className="text-base text-gray-500 mb-6 font-mono">${product.price} + ${accessory.price}</p>
                <div className="mb-8 font-mono text-4xl font-bold tracking-tight text-gray-900">
                  ${(product.price + accessory.price).toFixed(2)}
                </div>
                <Button variant="primary" className="w-full rounded-full h-14 text-lg font-bold shadow-xl shadow-black/10 hover:scale-105 transition-transform">
                  Add Bundle to Cart
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Recently Viewed (Mock) */}
        <div className="mt-32 border-t border-border pt-24">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl font-display font-bold">Recently Viewed</h2>
            <Link to="/shop" className="text-sm font-bold hover:text-primary transition-colors underline-offset-4 hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

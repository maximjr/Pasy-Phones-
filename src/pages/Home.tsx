import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Play, Flame, Shield, Truck, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products, brands } from "../data/mockData";
import ReviewsSection from "../components/ReviewsSection";
import FAQSection from "../components/FAQSection";
import StoreLocationSection from "../components/StoreLocationSection";
import { Button } from "../components/ui/Button";
import { Helmet } from "react-helmet-async";

export default function Home() {
  const featuredProducts = products.filter(p => p.isTrending).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const flashSaleProduct = products.find(p => p.oldPrice);

  const { scrollYProgress } = useScroll();
  const yHeroText = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityHeroText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="w-full">
      <Helmet>
        <title>PASSY PHONES | Premium Electronics & Devices</title>
        <meta name="description" content="Discover the latest in premium electronics, from cutting-edge smartphones to luxury accessories. Shop PASSY PHONES for the best technology." />
        <meta name="keywords" content="phones, electronics, accessories, tech, gadgets, premium" />
      </Helmet>
      {/* Luxury Hero */}
      <section className="relative h-[95vh] min-h-[700px] w-full bg-black overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1610945265064-3234dac7eb77?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero device" 
            className="w-full h-full object-cover mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
        </div>
        
        <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 z-10">
          <motion.div 
            style={{ y: yHeroText, opacity: opacityHeroText }}
            className="max-w-2xl text-white"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center py-2 px-5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-xs font-semibold tracking-widest uppercase mb-10 shadow-2xl"
            >
              Introducing Pasy X1 Pro
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-7xl md:text-8xl lg:text-9xl font-display font-semibold tracking-tighter mb-8 leading-[0.9]"
            >
              Beyond the <br/>Edge of Innovation.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-gray-300 font-light mb-12 max-w-xl leading-relaxed"
            >
              Experience the future in your hands. A masterpiece of engineering with revolutionary camera system and aerospace-grade titanium design.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap items-center gap-6"
            >
              <Link to="/product/p-1">
                <Button variant="primary" size="lg" className="bg-white text-black hover:bg-gray-100 shadow-[0_0_40px_rgba(255,255,255,0.2)] rounded-full h-14 px-8 text-base">
                  Buy Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-white border-white/30 hover:bg-white/10 hover:text-white transition-all">
                <Play className="mr-3 h-4 w-4 fill-current" /> Watch Film
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Feature Value Props */}
      <section className="bg-white py-16 relative z-20 -mt-10 rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.1)] border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-border">
            <motion.div whileHover={{ y: -5 }} className="flex flex-col items-center text-center px-8 pt-6 md:pt-0 group cursor-default">
               <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-500">
                 <Truck className="h-7 w-7 text-blue-600 group-hover:text-white transition-colors duration-500" />
               </div>
               <h4 className="font-bold text-lg mb-2">Free Express Delivery</h4>
               <p className="text-sm text-gray-500 leading-relaxed">On all orders over $500. Track your package in real-time.</p>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="flex flex-col items-center text-center px-8 pt-6 md:pt-0 group cursor-default">
               <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-500">
                 <Shield className="h-7 w-7 text-blue-600 group-hover:text-white transition-colors duration-500" />
               </div>
               <h4 className="font-bold text-lg mb-2">2-Year Premium Warranty</h4>
               <p className="text-sm text-gray-500 leading-relaxed">Includes accidental damage protection and priority support.</p>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="flex flex-col items-center text-center px-8 pt-6 md:pt-0 group cursor-default">
               <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-500">
                 <RotateCcw className="h-7 w-7 text-blue-600 group-hover:text-white transition-colors duration-500" />
               </div>
               <h4 className="font-bold text-lg mb-2">30-Day Returns</h4>
               <p className="text-sm text-gray-500 leading-relaxed">No questions asked. Free return shipping labels included.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Brands Banner */}
      <section className="border-b border-border bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-400 tracking-[0.3em] uppercase mb-12">Authorized Retailer For</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {brands.map((brand) => (
              <div key={brand} className="text-3xl font-display font-bold hover:text-blue-600 transition-colors cursor-pointer">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Section */}
      {flashSaleProduct && (
        <section className="py-32 bg-blue-600 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-white/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-black/10 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="lg:w-1/2 space-y-10">
                <div className="flex items-center gap-3 bg-white/10 w-fit px-5 py-2.5 rounded-full text-blue-100 font-bold tracking-widest uppercase text-xs border border-white/20 shadow-lg backdrop-blur-md">
                  <Flame className="h-5 w-5 text-orange-400" /> Flash Sale Ends Soon
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-bold leading-[1.1]">
                  {flashSaleProduct.name}
                </h2>
                <div className="flex items-end gap-6 border-b border-white/20 pb-10 w-fit">
                  <span className="text-6xl font-mono font-bold">${flashSaleProduct.price}</span>
                  <span className="text-3xl text-blue-300 line-through font-mono mb-2">${flashSaleProduct.oldPrice}</span>
                </div>
                <div className="flex gap-6">
                  <div className="bg-black/20 backdrop-blur-md rounded-3xl p-5 text-center min-w-[100px] border border-white/10 shadow-xl">
                    <div className="text-4xl font-mono font-bold">12</div>
                    <div className="text-xs text-blue-200 uppercase tracking-widest mt-2 font-medium">Hours</div>
                  </div>
                  <div className="bg-black/20 backdrop-blur-md rounded-3xl p-5 text-center min-w-[100px] border border-white/10 shadow-xl">
                    <div className="text-4xl font-mono font-bold">45</div>
                    <div className="text-xs text-blue-200 uppercase tracking-widest mt-2 font-medium">Mins</div>
                  </div>
                  <div className="bg-black/20 backdrop-blur-md rounded-3xl p-5 text-center min-w-[100px] border border-white/10 shadow-xl">
                    <div className="text-4xl font-mono font-bold">10</div>
                    <div className="text-xs text-blue-200 uppercase tracking-widest mt-2 font-medium">Secs</div>
                  </div>
                </div>
                <div className="pt-6">
                  <Link to={`/product/${flashSaleProduct.id}`}>
                    <Button variant="primary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100 shadow-2xl rounded-full h-16 px-12 text-lg hover:scale-105 transition-transform">
                      Shop Deal Now
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="lg:w-1/2 flex justify-center w-full">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                  className="relative w-full max-w-lg aspect-square bg-gradient-to-tr from-white/5 to-white/20 backdrop-blur-2xl rounded-full p-16 border border-white/20 shadow-2xl"
                >
                  <img src={flashSaleProduct.image} alt="Flash Sale" className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl scale-125 -translate-y-12" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trending Smartphones */}
      <section className="py-32 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">Trending Now</h2>
              <p className="text-gray-500 text-xl">The most desired devices this week.</p>
            </div>
            <Link to="/shop?trending=true">
              <Button variant="outline" className="rounded-full px-8 h-12">
                View all trending <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {featuredProducts.map((product, i) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Feature Section */}
      <section className="bg-black text-white py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <h2 className="text-5xl md:text-7xl font-display font-bold leading-[1.1]">
                Trade in your old phone.<br/>
                <span className="text-gray-500">Upgrade your life.</span>
              </h2>
              <p className="text-xl text-gray-400 font-light max-w-lg leading-relaxed">
                Get up to $600 credit toward your new device when you trade in an eligible smartphone. Seamless online valuation.
              </p>
              <ul className="space-y-6 font-mono text-base">
                <li className="flex items-center gap-6">
                  <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold border border-blue-500/20">1</div> 
                  Instant online estimate
                </li>
                <li className="flex items-center gap-6">
                  <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold border border-blue-500/20">2</div> 
                  Free shipping kit included
                </li>
                <li className="flex items-center gap-6">
                  <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold border border-blue-500/20">3</div> 
                  Data securely wiped
                </li>
              </ul>
              <Button variant="primary" size="lg" className="bg-white text-black hover:bg-gray-200 rounded-full h-16 px-12 text-lg hover:scale-105 transition-transform">
                Check Value
              </Button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/40 to-purple-600/40 blur-[120px] rounded-full" />
              <img 
                src="https://images.unsplash.com/photo-1592899677958-2f1d53086ebc?auto=format&fit=crop&q=80&w=1000" 
                alt="Trade in" 
                className="relative z-10 rounded-[3rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-32 bg-gray-50 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">New Arrivals</h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto">Fresh drops. Discover the latest technology just added to our collection.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {newArrivals.map((product, i) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-24 text-center">
            <Link to="/shop?isNew=true">
              <Button variant="outline" size="lg" className="rounded-full h-14 px-12 border-gray-300 hover:border-black hover:bg-black hover:text-white transition-all duration-300">
                Explore All New Releases
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection />

      {/* FAQs */}
      <FAQSection />

      {/* Store Location */}
      <StoreLocationSection />
    </div>
  );
}


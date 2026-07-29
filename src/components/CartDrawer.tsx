import { motion, AnimatePresence } from "motion/react";
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight, Truck, ChevronDown } from "lucide-react";
import { products } from "../data/mockData";
import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { useState } from "react";
import { cn } from "../lib/utils";

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [isShippingEstimatorOpen, setIsShippingEstimatorOpen] = useState(false);
  const [zipCode, setZipCode] = useState("");

  // Mock cart state. Real app would use context or state manager
  const cartItems = [
    { ...products[0], quantity: 1, selectedColor: "#000000", selectedStorage: "256GB" },
    { ...products[5], quantity: 1, selectedColor: "#FFFFFF", selectedStorage: undefined }
  ];

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 500;
  const progressToFreeShipping = Math.min((total / freeShippingThreshold) * 100, 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.5 }}
            className="fixed inset-y-0 right-0 w-full max-w-[480px] bg-white shadow-2xl z-50 flex flex-col rounded-l-[2rem] overflow-hidden border-l border-border"
          >
            <div className="flex items-center justify-between p-6 border-b border-border bg-gray-50/50">
              <h2 className="text-2xl font-display font-bold flex items-center gap-3">
                <ShoppingBag className="h-6 w-6" />
                Cart
                <span className="bg-black text-white text-xs px-2 py-0.5 rounded-full font-sans font-medium">
                  {cartItems.length}
                </span>
              </h2>
              <button 
                onClick={onClose} 
                className="p-2.5 hover:bg-white bg-transparent rounded-full transition-colors border border-transparent hover:border-border hover:shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-4 border-b border-border bg-white">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span>
                  {total >= freeShippingThreshold ? (
                    <span className="text-green-600">You've unlocked free shipping!</span>
                  ) : (
                    <span>Add <span className="font-mono">${(freeShippingThreshold - total).toFixed(2)}</span> for free shipping</span>
                  )}
                </span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressToFreeShipping}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full ${total >= freeShippingThreshold ? 'bg-green-500' : 'bg-black'}`}
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white no-scrollbar">
              <AnimatePresence>
                {cartItems.map((item, index) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={item.id} 
                    className="flex gap-5 group"
                  >
                    <div className="relative h-28 w-28 bg-gray-50 rounded-2xl overflow-hidden shrink-0 border border-border p-2">
                      <img src={item.image} alt={item.name} className="h-full w-full object-contain mix-blend-multiply transition-transform group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold text-gray-900 leading-tight pr-4">{item.name}</h3>
                          <button className="text-gray-400 hover:text-red-500 transition-colors shrink-0">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="text-xs text-gray-500 mt-2 flex items-center gap-2">
                          {item.selectedColor && (
                            <span className="flex items-center gap-1">
                              <span className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: item.selectedColor }} />
                            </span>
                          )}
                          {item.selectedStorage && (
                            <span className="bg-gray-100 px-1.5 py-0.5 rounded font-medium text-gray-600">{item.selectedStorage}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-border rounded-full h-9 bg-white shadow-sm">
                          <button className="px-3 text-gray-500 hover:text-black transition-colors"><Minus className="h-3.5 w-3.5" /></button>
                          <span className="text-sm font-mono font-bold w-6 text-center">{item.quantity}</span>
                          <button className="px-3 text-gray-500 hover:text-black transition-colors"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        <span className="font-mono font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="border-t border-border bg-gray-50/80 backdrop-blur-md">
              {/* Shipping Estimator */}
              <div className="border-b border-border">
                <button 
                  onClick={() => setIsShippingEstimatorOpen(!isShippingEstimatorOpen)}
                  className="w-full flex items-center justify-between p-4 text-sm font-bold text-gray-700 hover:text-black transition-colors"
                >
                  <span className="flex items-center gap-2"><Truck className="h-4 w-4" /> Estimate Shipping</span>
                  <ChevronDown className={cn("h-4 w-4 transition-transform", isShippingEstimatorOpen ? "rotate-180" : "")} />
                </button>
                <AnimatePresence>
                  {isShippingEstimatorOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 flex gap-2">
                        <input 
                          type="text" 
                          placeholder="ZIP Code" 
                          value={zipCode}
                          onChange={(e) => setZipCode(e.target.value)}
                          className="flex-1 bg-white border border-border rounded-xl px-4 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                        />
                        <Button variant="outline" className="rounded-xl h-10 px-4 text-sm">Calculate</Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-6">
                <div className="space-y-3 font-mono text-sm mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    {total >= freeShippingThreshold ? <span className="text-green-600 font-sans font-bold">Free</span> : <span>Calculated</span>}
                  </div>
                </div>
                
                <div className="flex justify-between items-end mb-6">
                  <span className="text-lg font-bold text-gray-900 font-display">Total</span>
                  <span className="text-3xl font-bold font-mono text-gray-900">${total.toFixed(2)}</span>
                </div>
                
                <Link to="/checkout" onClick={onClose} className="block w-full">
                  <Button variant="primary" className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform group">
                    Secure Checkout <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

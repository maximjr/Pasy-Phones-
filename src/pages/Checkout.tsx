import { Link } from "react-router-dom";
import { Check, ChevronRight, ShoppingBag, ShieldCheck, CreditCard, Apple, Lock } from "lucide-react";
import { products } from "../data/mockData";
import { useState, FormEvent } from "react";
import { Button } from "../components/ui/Button";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { Helmet } from "react-helmet-async";

export default function Checkout() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay'>('card');
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const cartItems = [
    { ...products[0], quantity: 1, selectedColor: "#000000", selectedStorage: "256GB" },
    { ...products[5], quantity: 1, selectedColor: "#FFFFFF", selectedStorage: undefined }
  ];
  
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping: number = 0;
  const tax = (subtotal - discount) * 0.08;
  const total = (subtotal - discount) + shipping + tax;

  const handleApplyCoupon = () => {
    if (couponCode.toLowerCase() === "pasy10") {
      setDiscount(subtotal * 0.1);
    } else {
      alert("Invalid coupon code");
    }
  };

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-24 px-4">
        <Helmet>
          <title>Order Successful | PASSY PHONES</title>
        </Helmet>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[2rem] shadow-2xl shadow-black/5 max-w-lg w-full text-center border border-border"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner"
          >
            <Check className="h-12 w-12" />
          </motion.div>
          <h1 className="text-4xl font-display font-bold mb-4">Payment Successful</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Thank you for your purchase. Your order <span className="font-mono font-medium text-gray-900">#ORD-{Math.floor(Math.random() * 100000)}</span> is being processed and a confirmation email has been sent.
          </p>
          <div className="bg-gray-50 p-6 rounded-2xl mb-8 text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Amount Paid:</span>
              <span className="font-mono font-medium">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Payment Method:</span>
              <span className="font-medium">{paymentMethod === 'card' ? 'Credit Card (ending in 4242)' : 'Apple Pay'}</span>
            </div>
          </div>
          <Link to="/">
            <Button variant="primary" className="w-full h-14 rounded-full text-lg shadow-lg">
              Return to Store
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-24">
      <Helmet>
        <title>Checkout | PASSY PHONES</title>
      </Helmet>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-12 pb-6 border-b border-border">
          <Link to="/" className="text-3xl font-display font-bold tracking-tight hover:text-primary transition-colors">PASY.</Link>
          <div className="flex items-center text-sm font-medium text-gray-500 gap-2">
            <Lock className="h-4 w-4" /> Secure Checkout
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleCheckout} className="space-y-10">
              
              {/* Express Checkout */}
              <section>
                <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4 text-center">Express Checkout</h2>
                <div className="flex justify-center mb-6">
                  <button type="button" onClick={() => setPaymentMethod('apple_pay')} className="w-full sm:w-2/3 bg-black text-white h-12 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                    <Apple className="h-5 w-5 fill-current" /> Pay
                  </button>
                </div>
                <div className="relative flex items-center py-5">
                  <div className="flex-grow border-t border-border"></div>
                  <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">OR CONTINUE BELOW</span>
                  <div className="flex-grow border-t border-border"></div>
                </div>
              </section>

              {/* Contact */}
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-display font-bold">Contact Information</h2>
                  <div className="text-sm text-gray-500">
                    Already have an account? <Link to="/login" className="text-blue-600 hover:underline font-medium">Log in</Link>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <input type="email" required placeholder="Email address" className="w-full border border-border rounded-2xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-sm" />
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer p-1">
                    <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-600" />
                    <span className="text-sm text-gray-600 font-medium">Email me with news and offers</span>
                  </label>
                </div>
              </section>

              {/* Shipping */}
              <section>
                <h2 className="text-2xl font-display font-bold mb-6">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <select className="w-full border border-border rounded-2xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 appearance-none shadow-sm cursor-pointer font-medium">
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                    </select>
                  </div>
                  <div className="col-span-1">
                    <input type="text" required placeholder="First name" className="w-full border border-border rounded-2xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm" />
                  </div>
                  <div className="col-span-1">
                    <input type="text" required placeholder="Last name" className="w-full border border-border rounded-2xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm" />
                  </div>
                  <div className="col-span-2">
                    <input type="text" required placeholder="Address" className="w-full border border-border rounded-2xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <input type="text" required placeholder="City" className="w-full border border-border rounded-2xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm" />
                  </div>
                  <div className="col-span-1 sm:col-span-1">
                    <input type="text" required placeholder="State" className="w-full border border-border rounded-2xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <input type="text" required placeholder="ZIP code" className="w-full border border-border rounded-2xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm" />
                  </div>
                </div>
              </section>

              {/* Payment */}
              <section>
                <h2 className="text-2xl font-display font-bold mb-2">Payment</h2>
                <p className="text-sm text-gray-500 mb-6 flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-green-600" /> All transactions are secure and encrypted.</p>
                <div className="border border-border rounded-2xl bg-white overflow-hidden shadow-sm">
                  <div 
                    className={cn("p-5 border-b border-border flex items-center justify-between cursor-pointer transition-colors", paymentMethod === 'card' ? 'bg-blue-50/50' : 'bg-white')}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <label className="flex items-center gap-3 font-medium cursor-pointer">
                      <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="w-5 h-5 text-blue-600 focus:ring-blue-600" />
                      Credit Card
                    </label>
                    <CreditCard className="h-5 w-5 text-gray-400" />
                  </div>
                  <AnimatePresence>
                    {paymentMethod === 'card' && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-gray-50/50"
                      >
                        <div className="p-6 space-y-4">
                          <div className="col-span-2 relative">
                            <input type="text" required={paymentMethod === 'card'} placeholder="Card number" className="w-full border border-border rounded-xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 font-mono shadow-sm pl-12" />
                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <input type="text" required={paymentMethod === 'card'} placeholder="MM / YY" className="w-full border border-border rounded-xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 font-mono shadow-sm" />
                            <input type="text" required={paymentMethod === 'card'} placeholder="CVC" className="w-full border border-border rounded-xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 font-mono shadow-sm" />
                          </div>
                          <div className="col-span-2">
                            <input type="text" required={paymentMethod === 'card'} placeholder="Name on card" className="w-full border border-border rounded-xl p-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <div 
                    className={cn("p-5 flex items-center justify-between cursor-pointer transition-colors border-t border-border", paymentMethod === 'apple_pay' ? 'bg-blue-50/50' : 'bg-white')}
                    onClick={() => setPaymentMethod('apple_pay')}
                  >
                    <label className="flex items-center gap-3 font-medium cursor-pointer">
                      <input type="radio" name="payment" checked={paymentMethod === 'apple_pay'} onChange={() => setPaymentMethod('apple_pay')} className="w-5 h-5 text-blue-600 focus:ring-blue-600" />
                      Apple Pay
                    </label>
                    <Apple className="h-5 w-5 fill-current text-gray-400" />
                  </div>
                </div>
              </section>

              <Button type="submit" variant="primary" className="w-full h-16 rounded-2xl text-lg shadow-xl shadow-primary/20">
                Pay ${total.toFixed(2)}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-24 bg-white p-8 rounded-[2rem] border border-border shadow-xl shadow-black/5">
              <h2 className="text-xl font-display font-bold mb-8 flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" /> Order Summary
              </h2>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-4 items-start">
                    <div className="relative w-20 h-20 bg-gray-50 rounded-2xl border border-border overflow-hidden shrink-0 flex items-center justify-center p-2">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                      <span className="absolute -top-1 -right-1 w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 pt-1">
                      <h4 className="font-semibold text-gray-900 leading-tight mb-1">{item.name}</h4>
                      <div className="text-xs text-gray-500 mb-1 flex items-center gap-1.5">
                        {item.selectedColor && (
                          <div className="flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full border border-gray-300" style={{ backgroundColor: item.selectedColor }} />
                          </div>
                        )}
                        {item.selectedStorage && <span>{item.selectedStorage}</span>}
                      </div>
                    </div>
                    <div className="font-mono text-sm font-semibold pt-1">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 border-y border-border py-6 mb-6">
                <input 
                  type="text" 
                  placeholder="Discount code (try 'PASY10')" 
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 border border-border rounded-xl px-4 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-colors" 
                />
                <Button variant="secondary" onClick={handleApplyCoupon} className="rounded-xl px-6 h-12">Apply</Button>
              </div>

              <div className="space-y-4 font-mono text-sm mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount (PASY10)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {shipping === 0 ? <span className="text-green-600">Free</span> : <span>${shipping.toFixed(2)}</span>}
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-end border-t border-border pt-6 font-mono">
                <span className="text-lg text-gray-900 font-sans font-bold">Total</span>
                <div className="text-right">
                  <span className="text-xs text-gray-500 mr-2 font-sans">USD</span>
                  <span className="text-3xl font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

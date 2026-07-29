import { Link } from "react-router-dom";
import { ShoppingBag, Search, Menu, User, X, Settings } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar({ onOpenCart, onOpenSearch }: { onOpenCart: () => void; onOpenSearch: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass border-b shadow-sm"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-display font-bold tracking-tight">
            PASY<span className="text-blue-600">.</span>
          </Link>
          <nav className="hidden space-x-6 md:flex">
            <Link to="/shop" className="text-sm font-medium hover:text-blue-600 transition-colors">Shop</Link>
            <Link to="/shop?category=Smartphones" className="text-sm font-medium hover:text-blue-600 transition-colors">Phones</Link>
            <Link to="/shop?category=Accessories" className="text-sm font-medium hover:text-blue-600 transition-colors">Accessories</Link>
            <Link to="/brands" className="text-sm font-medium hover:text-blue-600 transition-colors">Brands</Link>
          </nav>
        </div>

        <div className="flex items-center space-x-4 md:space-x-6">
          <button 
            className="text-primary hover:text-blue-600 transition-colors"
            onClick={onOpenSearch}
          >
            <Search className="h-5 w-5" strokeWidth={1.5} />
          </button>
          {user?.role === 'super_admin' && (
            <Link to="/admin" className="text-primary hover:text-blue-600 transition-colors hidden sm:flex items-center gap-2 font-medium text-sm">
              <Settings className="h-5 w-5" strokeWidth={1.5} />
              <span className="hidden lg:inline">Super_Admin Panel</span>
            </Link>
          )}
          <button className="text-primary hover:text-blue-600 transition-colors hidden sm:block">
            <Link to="/account">
              <User className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          </button>
          <button 
            className="relative text-primary hover:text-blue-600 transition-colors"
            onClick={onOpenCart}
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
              2
            </span>
          </button>
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-0 z-50 bg-background md:hidden"
          >
            <div className="flex h-16 items-center justify-between px-4 border-b border-border">
              <span className="text-xl font-display font-bold">PASY.</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex flex-col p-4 space-y-4">
              <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium border-b border-border pb-4">Shop All</Link>
              <Link to="/shop?category=Smartphones" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium border-b border-border pb-4">Phones</Link>
              <Link to="/shop?category=Accessories" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium border-b border-border pb-4">Accessories</Link>
              <Link to="/brands" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium pb-4">Brands</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

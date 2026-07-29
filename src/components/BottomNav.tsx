import { Home, Search, ShoppingBag, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

export default function BottomNav({ onOpenCart, onOpenSearch }: { onOpenCart: () => void; onOpenSearch: () => void }) {
  const location = useLocation();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-border z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-around h-16 pb-[env(safe-area-inset-bottom)]">
        <Link 
          to="/" 
          className={cn("flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors", location.pathname === "/" ? "text-blue-600" : "text-gray-500 hover:text-gray-900")}
        >
          <Home className="h-5 w-5" strokeWidth={location.pathname === "/" ? 2 : 1.5} />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        
        <button 
          onClick={onOpenSearch}
          className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-500 hover:text-gray-900 transition-colors"
        >
          <Search className="h-5 w-5" strokeWidth={1.5} />
          <span className="text-[10px] font-medium">Search</span>
        </button>

        <button 
          onClick={onOpenCart}
          className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-500 hover:text-gray-900 transition-colors relative"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-2 bg-black text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">2</span>
          </div>
          <span className="text-[10px] font-medium">Cart</span>
        </button>

        <Link 
          to="/account" 
          className={cn("flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors", location.pathname.includes("/account") ? "text-blue-600" : "text-gray-500 hover:text-gray-900")}
        >
          <User className="h-5 w-5" strokeWidth={location.pathname.includes("/account") ? 2 : 1.5} />
          <span className="text-[10px] font-medium">Account</span>
        </Link>
      </div>
    </div>
  );
}

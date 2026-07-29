import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Link } from "react-router-dom";
import { User, Package, Heart, LogOut, Settings, MapPin, CreditCard, Bell, Star, HelpCircle, Download, Shield, RefreshCcw, Award, Clock, ArrowLeftRight } from "lucide-react";
import { cn } from "../../lib/utils";

export default function CustomerLayout() {
  const { user, loading, signOut } = useAuth();
  const location = useLocation();

  if (loading) return <div className="min-h-[50vh] flex items-center justify-center">Loading...</div>;

  if (!user) {
    return <Navigate to="/auth/login" />;
  }

  const adminGroup = {
    title: "Administration",
    items: [
      { name: "Super_Admin Panel", path: "/admin", icon: Settings },
    ]
  };

  const navGroups = [
    ...(user.role === 'super_admin' ? [adminGroup] : []),
    {
      title: "My Account",
      items: [
        { name: "Dashboard", path: "/account", icon: User },
        { name: "Orders", path: "/account/orders", icon: Package },
        { name: "Wishlist", path: "/account/wishlist", icon: Heart },
        { name: "Recently Viewed", path: "/account/recently-viewed", icon: Clock },
        { name: "Compare", path: "/account/compare", icon: ArrowLeftRight },
      ]
    },
    {
      title: "Preferences",
      items: [
        { name: "Addresses", path: "/account/addresses", icon: MapPin },
        { name: "Payment Methods", path: "/account/payments", icon: CreditCard },
        { name: "Notifications", path: "/account/notifications", icon: Bell },
      ]
    },
    {
      title: "Services",
      items: [
        { name: "Trade-ins", path: "/account/trade-ins", icon: RefreshCcw },
        { name: "Warranty", path: "/account/warranty", icon: Shield },
        { name: "Reward Points", path: "/account/rewards", icon: Award },
        { name: "Downloads", path: "/account/downloads", icon: Download },
      ]
    },
    {
      title: "Feedback & Support",
      items: [
        { name: "Reviews", path: "/account/reviews", icon: Star },
        { name: "Support Tickets", path: "/account/support", icon: HelpCircle },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold tracking-tight mb-2">My Account</h1>
            <p className="text-gray-500">Welcome back, {user.displayName || user.email}</p>
          </div>
          <div className="hidden sm:block text-right">
            <div className="text-sm text-gray-500 font-medium">Reward Balance</div>
            <div className="text-2xl font-bold font-mono text-primary flex items-center gap-1 justify-end">
              <Award className="h-5 w-5" /> 2,450
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          
          <aside className="lg:col-span-1">
            <nav className="flex flex-col space-y-8 bg-white p-6 rounded-[2rem] border border-border shadow-xl shadow-black/5 sticky top-24">
              
              {navGroups.map((group, idx) => (
                <div key={idx}>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 px-4">{group.title}</h3>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const isActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.name}
                          to={item.path}
                          className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium",
                            isActive 
                              ? "bg-blue-50 text-blue-700 shadow-inner" 
                              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                          )}
                        >
                          <item.icon className={cn("h-4 w-4", isActive ? "text-blue-600" : "text-gray-400")} />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}

              <hr className="my-2 border-border" />
              <button
                onClick={signOut}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors text-sm font-medium text-left w-full"
              >
                <LogOut className="h-4 w-4 text-red-400" />
                Sign Out
              </button>
            </nav>
          </aside>

          <main className="lg:col-span-3">
            <Outlet />
          </main>

        </div>
      </div>
    </div>
  );
}

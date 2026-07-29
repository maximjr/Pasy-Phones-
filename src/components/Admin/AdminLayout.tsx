import { Navigate, Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { cn } from "../../lib/utils";

const navigationGroups = [
  {
    title: "Overview",
    items: [
      { name: "Executive Dashboard", href: "/admin/dashboard" },
      { name: "Analytics & Reports", href: "/admin/analytics" },
    ]
  },
  {
    title: "Catalog",
    items: [
      { name: "Products", href: "/admin/products" },
      { name: "Inventory", href: "/admin/inventory" },
      { name: "Brands", href: "/admin/brands" },
      { name: "Categories", href: "/admin/categories" },
    ]
  },
  {
    title: "Sales & Operations",
    items: [
      { name: "Orders", href: "/admin/orders" },
      { name: "Trade-ins", href: "/admin/trade-ins" },
      { name: "Returns", href: "/admin/returns" },
      { name: "Warranty", href: "/admin/warranty" },
    ]
  },
  {
    title: "Customers & Marketing",
    items: [
      { name: "Customers", href: "/admin/customers" },
      { name: "Reviews", href: "/admin/reviews" },
      { name: "Coupons", href: "/admin/coupons" },
      { name: "Promotions", href: "/admin/promotions" },
      { name: "Marketing", href: "/admin/marketing" },
      { name: "Support Tickets", href: "/admin/support-tickets" },
    ]
  },
  {
    title: "System & Content",
    items: [
      { name: "CMS Manager", href: "/admin/cms" },
      { name: "Staff", href: "/admin/staff" },
      { name: "Roles & Permissions", href: "/admin/roles" },
      { name: "Audit Logs", href: "/admin/audit-logs" },
      { name: "System Settings", href: "/admin/settings" },
    ]
  }
];

export default function AdminLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user || user.role === "customer") {
    return <Navigate to="/admin/login" />;
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-gray-900 text-gray-300 flex flex-col hidden md:flex shrink-0">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-xl font-display font-bold tracking-tight text-white">PASY. Enterprise</h2>
          <span className="text-xs text-gray-500 uppercase tracking-wider font-bold mt-1 block">Admin Portal</span>
        </div>
        <nav className="flex-1 p-4 space-y-6 overflow-y-auto custom-scrollbar">
          {navigationGroups.map((group, idx) => (
            <div key={idx}>
              <h3 className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{group.title}</h3>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <Link 
                    key={item.name} 
                    to={item.href} 
                    className={cn(
                      "block px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                      location.pathname === item.href 
                        ? "bg-blue-600 text-white shadow-sm" 
                        : "hover:bg-gray-800 hover:text-white"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-800 bg-gray-950">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
              {user.email?.charAt(0).toUpperCase()}
            </div>
            <div className="text-sm overflow-hidden text-ellipsis whitespace-nowrap">
              <p className="font-medium text-white">{user.displayName || 'Enterprise Admin'}</p>
              <p className="text-xs text-gray-400 capitalize">{user.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden w-full">
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-8 shrink-0">
          <div className="font-medium text-gray-500">v3.0.0-enterprise</div>
          <div className="flex items-center gap-4">
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors">
               <span className="sr-only">Notifications</span>
               🔔
            </button>
            <button className="text-sm font-medium hover:text-red-600 text-gray-500 transition-colors">Sign out</button>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-4 md:p-8 custom-scrollbar">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

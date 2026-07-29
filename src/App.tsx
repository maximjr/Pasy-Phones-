import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import Layout from "./components/Layout";
import PageTransition from "./components/PageTransition";

// Lazy load pages for performance optimization
const Home = lazy(() => import("./pages/Home"));
const Shop = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Login = lazy(() => import("./pages/Auth/Login"));

import AdminLogin from "./pages/Admin/AdminLogin";

// Lazy load admin/customer layouts and pages
const AdminLayout = lazy(() => import("./components/Admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./pages/Admin/AdminDashboard"));
const AdminAnalytics = lazy(() => import("./pages/Admin/AdminAnalytics"));
const CMSManager = lazy(() => import("./pages/Admin/CMSManager"));
const AdminProducts = lazy(() => import("./pages/Admin/Products"));
const AdminInventory = lazy(() => import("./pages/Admin/Inventory"));
const AdminBrands = lazy(() => import("./pages/Admin/Brands"));
const AdminOrders = lazy(() => import("./pages/Admin/Orders"));
const AdminAuditLogs = lazy(() => import("./pages/Admin/AuditLogs"));
const MockAdminPage = lazy(() => import("./pages/Admin/MockAdminPage"));
const CustomerLayout = lazy(() => import("./components/Customer/CustomerLayout"));
const CustomerDashboard = lazy(() => import("./pages/Customer/CustomerDashboard"));
const CustomerOrders = lazy(() => import("./pages/Customer/CustomerOrders"));
const CustomerWishlist = lazy(() => import("./pages/Customer/CustomerWishlist"));
const CustomerMockPages = lazy(() => import("./pages/Customer/CustomerMockPages"));

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="w-8 h-8 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
  </div>
);

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<PageTransition><Home /></PageTransition>} />
            <Route path="shop" element={<PageTransition><Shop /></PageTransition>} />
            <Route path="brands" element={<PageTransition><Shop /></PageTransition>} />
            <Route path="product/:id" element={<PageTransition><ProductDetail /></PageTransition>} />
            
            <Route path="auth/login" element={<PageTransition><Login /></PageTransition>} />
            
            <Route path="account" element={<PageTransition><CustomerLayout /></PageTransition>}>
              <Route index element={<CustomerDashboard />} />
              <Route path="orders" element={<CustomerOrders />} />
              <Route path="wishlist" element={<CustomerWishlist />} />
              <Route path="*" element={<CustomerMockPages />} />
            </Route>
          </Route>
          
          <Route path="/checkout" element={<PageTransition><Checkout /></PageTransition>} />
          
          <Route path="/admin/login" element={<PageTransition><AdminLogin /></PageTransition>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="inventory" element={<AdminInventory />} />
            <Route path="brands" element={<AdminBrands />} />
            <Route path="categories" element={<MockAdminPage title="Categories" description="Organize your store hierarchy and product taxonomies." />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="trade-ins" element={<MockAdminPage title="Trade-ins" description="Manage customer device trade-in requests and appraisals." />} />
            <Route path="returns" element={<MockAdminPage title="Returns" description="Process RMAs, refunds, and return shipping labels." />} />
            <Route path="warranty" element={<MockAdminPage title="Warranty" description="Manage warranty claims and extended protection plans." />} />
            <Route path="customers" element={<MockAdminPage title="Customers" description="View customer profiles, purchase history, and segmentation." />} />
            <Route path="reviews" element={<MockAdminPage title="Reviews" description="Moderate customer product reviews and ratings." />} />
            <Route path="coupons" element={<MockAdminPage title="Coupons" description="Create and manage discount codes and voucher rules." />} />
            <Route path="promotions" element={<MockAdminPage title="Promotions" description="Set up automated sales, bundle deals, and cart discounts." />} />
            <Route path="marketing" element={<MockAdminPage title="Marketing" description="Manage email campaigns, newsletters, and push notifications." />} />
            <Route path="support-tickets" element={<MockAdminPage title="Support Tickets" description="Handle customer inquiries, issues, and chat transcripts." />} />
            <Route path="cms" element={<CMSManager />} />
            <Route path="staff" element={<MockAdminPage title="Staff" description="Manage employee accounts and internal communications." />} />
            <Route path="roles" element={<MockAdminPage title="Roles & Permissions" description="Configure access control lists and permission groups." />} />
            <Route path="audit-logs" element={<AdminAuditLogs />} />
            <Route path="settings" element={<MockAdminPage title="System Settings" description="Configure store preferences, taxes, shipping, and integrations." />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}



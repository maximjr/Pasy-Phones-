import { useLocation } from "react-router-dom";
import CustomerModule from "../../components/Customer/CustomerModule";
import { Package, Heart, MapPin, CreditCard, Bell, Star, HelpCircle, Download, Shield, RefreshCcw, Award, Clock, ArrowLeftRight } from "lucide-react";

export default function CustomerMockPages() {
  const location = useLocation();
  const path = location.pathname.split("/").pop();

  const mockData = {
    "orders": { title: "Order History", desc: "View and track your recent orders", icon: <Package className="h-6 w-6 text-blue-600" /> },
    "wishlist": { title: "Wishlist", desc: "Items you've saved for later", icon: <Heart className="h-6 w-6 text-red-600" /> },
    "recently-viewed": { title: "Recently Viewed", desc: "Products you've looked at recently", icon: <Clock className="h-6 w-6 text-gray-600" /> },
    "compare": { title: "Compare Products", desc: "Side-by-side product comparisons", icon: <ArrowLeftRight className="h-6 w-6 text-blue-600" /> },
    "addresses": { title: "Saved Addresses", desc: "Manage your shipping and billing addresses", icon: <MapPin className="h-6 w-6 text-green-600" /> },
    "payments": { title: "Payment Methods", desc: "Manage your saved credit cards and wallets", icon: <CreditCard className="h-6 w-6 text-purple-600" /> },
    "notifications": { title: "Notifications", desc: "Manage your email and SMS preferences", icon: <Bell className="h-6 w-6 text-yellow-600" /> },
    "trade-ins": { title: "Trade-ins", desc: "Track the status of your device trade-ins", icon: <RefreshCcw className="h-6 w-6 text-blue-600" /> },
    "warranty": { title: "Warranty & Coverage", desc: "View AppleCare and Pasy Protection plans", icon: <Shield className="h-6 w-6 text-green-600" /> },
    "rewards": { title: "Reward Points", desc: "View your Pasy Points balance and tier", icon: <Award className="h-6 w-6 text-orange-600" /> },
    "downloads": { title: "Downloads", desc: "Digital receipts, invoices, and manuals", icon: <Download className="h-6 w-6 text-blue-600" /> },
    "reviews": { title: "My Reviews", desc: "Products you've rated and reviewed", icon: <Star className="h-6 w-6 text-yellow-500" /> },
    "support": { title: "Support Tickets", desc: "Track your active customer support requests", icon: <HelpCircle className="h-6 w-6 text-blue-600" /> }
  };

  const data = mockData[path as keyof typeof mockData] || {
    title: "Page Not Found",
    desc: "This module is currently unavailable",
    icon: <HelpCircle className="h-6 w-6 text-gray-400" />
  };

  return (
    <CustomerModule title={data.title} description={data.desc} icon={data.icon} />
  );
}

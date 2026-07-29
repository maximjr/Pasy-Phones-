import { Package, Search, Filter, ChevronRight, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import CustomerModule from "../../components/Customer/CustomerModule";
import { Button } from "../../components/ui/Button";
import { products } from "../../data/mockData";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Mock orders data
const mockOrders = [
  {
    id: "ORD-9482-1049",
    date: "Oct 24, 2026",
    status: "Delivered",
    total: 1199.00,
    items: [
      { product: products[0], quantity: 1, color: "Space Black", storage: "256GB" }
    ],
    tracking: "TRK992837482"
  },
  {
    id: "ORD-8372-9284",
    date: "Sep 12, 2026",
    status: "Processing",
    total: 899.00,
    items: [
      { product: products[1], quantity: 1, color: "Titanium White", storage: "512GB" },
      { product: products[6], quantity: 1, color: "Midnight", storage: null } // Accessory
    ],
    tracking: null
  },
  {
    id: "ORD-7263-8392",
    date: "Jan 05, 2026",
    status: "Cancelled",
    total: 249.00,
    items: [
      { product: products[5], quantity: 1, color: "Silver", storage: null }
    ],
    tracking: null
  }
];

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case 'Delivered': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    case 'Processing': return <Clock className="h-4 w-4 text-blue-500" />;
    case 'Cancelled': return <AlertCircle className="h-4 w-4 text-red-500" />;
    default: return <Package className="h-4 w-4 text-gray-500" />;
  }
};

const StatusBadge = ({ status }: { status: string }) => {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border",
      status === 'Delivered' ? "bg-green-50 text-green-700 border-green-200" :
      status === 'Processing' ? "bg-blue-50 text-blue-700 border-blue-200" :
      "bg-red-50 text-red-700 border-red-200"
    )}>
      <StatusIcon status={status} />
      {status}
    </span>
  );
};

export default function CustomerOrders() {
  const [filter, setFilter] = useState("All");

  const filteredOrders = filter === "All" 
    ? mockOrders 
    : mockOrders.filter(o => o.status === filter);

  return (
    <CustomerModule 
      title="Order History" 
      description="View and track your recent orders" 
      icon={<Package className="h-6 w-6 text-blue-600" />}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {["All", "Processing", "Delivered", "Cancelled"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-1.5 text-sm font-bold rounded-lg transition-all",
                filter === f ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900"
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search orders..." 
            className="w-full sm:w-64 bg-white border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          />
        </div>
      </div>

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {filteredOrders.length > 0 ? filteredOrders.map((order) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={order.id} 
              className="border border-border rounded-[1.5rem] overflow-hidden bg-white hover:shadow-md transition-shadow"
            >
              {/* Order Header */}
              <div className="bg-gray-50 border-b border-border p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="grid grid-cols-2 sm:flex sm:gap-8 gap-y-4">
                  <div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Order Placed</div>
                    <div className="text-sm font-medium text-gray-900">{order.date}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Total Amount</div>
                    <div className="text-sm font-mono font-bold text-gray-900">${order.total.toFixed(2)}</div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Order ID</div>
                    <div className="text-sm font-mono font-medium text-gray-900">{order.id}</div>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end gap-2">
                  <StatusBadge status={order.status} />
                  {order.tracking && (
                    <span className="text-xs text-blue-600 font-bold hover:underline cursor-pointer">
                      Track: {order.tracking}
                    </span>
                  )}
                </div>
              </div>

              {/* Order Items */}
              <div className="p-4 sm:p-6 space-y-6">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-4 sm:gap-6">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 rounded-2xl border border-border flex items-center justify-center p-2 shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                      <div>
                        <Link to={`/product/${item.product.id}`} className="font-bold text-lg text-gray-900 hover:text-primary transition-colors line-clamp-1">
                          {item.product.name}
                        </Link>
                        <div className="text-sm text-gray-500 mt-1 flex flex-wrap gap-2">
                          <span className="bg-gray-100 px-2 py-0.5 rounded font-medium">{item.color}</span>
                          {item.storage && <span className="bg-gray-100 px-2 py-0.5 rounded font-medium text-gray-600">{item.storage}</span>}
                          <span className="text-gray-400">Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="rounded-xl flex-1 sm:flex-none">
                          View Item
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-xl flex-1 sm:flex-none">
                          Buy Again
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-gray-50 border-t border-border p-3 px-6 flex justify-center sm:justify-end">
                 <button className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group">
                    View Invoice <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
            </motion.div>
          )) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-500">You don't have any {filter !== 'All' ? filter.toLowerCase() : ''} orders yet.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </CustomerModule>
  );
}

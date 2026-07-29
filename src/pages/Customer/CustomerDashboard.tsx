import { useAuth } from "../../contexts/AuthContext";
import { Package, Truck, RefreshCcw, Award, ChevronRight, Clock, Star, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../../data/mockData";
import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";

export default function CustomerDashboard() {
  const { user } = useAuth();
  const recentlyViewed = products.slice(0, 3);

  return (
    <div className="space-y-10">
      <Helmet>
        <title>My Dashboard | PASSY PHONES</title>
      </Helmet>
      
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-[2rem] border border-border shadow-sm flex flex-col">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
            <Package className="h-6 w-6" />
          </div>
          <div className="mt-auto">
            <p className="text-sm text-gray-500 font-medium mb-1">Total Orders</p>
            <h3 className="font-display font-bold text-3xl">12</h3>
          </div>
        </motion.div>
        
        <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-[2rem] border border-border shadow-sm flex flex-col">
          <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-6">
            <Truck className="h-6 w-6" />
          </div>
          <div className="mt-auto">
            <p className="text-sm text-gray-500 font-medium mb-1">Active Deliveries</p>
            <h3 className="font-display font-bold text-3xl">2</h3>
          </div>
        </motion.div>
        
        <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-[2rem] border border-border shadow-sm flex flex-col">
          <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center mb-6">
            <Award className="h-6 w-6" />
          </div>
          <div className="mt-auto">
            <p className="text-sm text-gray-500 font-medium mb-1">Reward Points</p>
            <h3 className="font-display font-bold text-3xl">2,450</h3>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-[2rem] border border-border shadow-sm flex flex-col">
          <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="mt-auto">
            <p className="text-sm text-gray-500 font-medium mb-1">Active Warranties</p>
            <h3 className="font-display font-bold text-3xl">4</h3>
          </div>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Recent Orders */}
        <div className="bg-white rounded-[2rem] border border-border shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-border flex items-center justify-between bg-gray-50/50">
            <h2 className="font-display font-bold text-xl">Recent Orders</h2>
            <Link to="/account/orders" className="text-sm text-blue-600 font-medium hover:underline flex items-center">
              View All <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-center">
            <div className="space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center border border-border">
                    <Package className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">Order #ORD-{9000 + i}</h4>
                    <p className="text-sm text-gray-500">Placed on Oct 1{i}, 2023</p>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-medium text-gray-900">${(999.00 * i).toFixed(2)}</div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md mt-1 inline-block">Delivered</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recently Viewed */}
        <div className="bg-white rounded-[2rem] border border-border shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-border flex items-center justify-between bg-gray-50/50">
            <h2 className="font-display font-bold text-xl flex items-center gap-2">
              <Clock className="h-5 w-5 text-gray-400" /> Recently Viewed
            </h2>
          </div>
          <div className="p-6 flex-1">
            <div className="space-y-4">
              {recentlyViewed.map(product => (
                <Link to={`/product/${product.id}`} key={product.id} className="flex items-center gap-4 group hover:bg-gray-50 p-2 -mx-2 rounded-2xl transition-colors">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{product.name}</h4>
                    <div className="flex items-center gap-1 text-sm text-amber-500 mt-1">
                      <Star className="h-3 w-3 fill-current" />
                      <span className="text-gray-600 font-medium">{product.rating}</span>
                    </div>
                  </div>
                  <div className="font-mono font-medium">
                    ${product.price}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

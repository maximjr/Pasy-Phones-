import { Activity, DollarSign, Package, ShoppingBag, Users, TrendingUp, BarChart3, PieChart, Target } from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Revenue", value: "$124,500.00", icon: DollarSign, trend: "+12.5%" },
    { title: "Active Orders", value: "142", icon: ShoppingBag, trend: "+5.2%" },
    { title: "Total Customers", value: "8,234", icon: Users, trend: "+18.1%" },
    { title: "Products in Stock", value: "1,423", icon: Package, trend: "-2.4%" },
  ];

  return (
    <div className="space-y-8">
      <Helmet>
        <title>Admin Dashboard | PASSY PHONES</title>
      </Helmet>
      <div>
        <h2 className="text-2xl font-display font-bold">Executive Dashboard</h2>
        <p className="text-gray-500 mt-1">Real-time enterprise intelligence and business metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-border shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                <stat.icon className="h-5 w-5" />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {stat.trend}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
            <p className="text-2xl font-bold font-mono mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* BI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <Target className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Predicted CLV</p>
            <p className="text-lg font-bold font-mono">$450.20</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Conversion Rate</p>
            <p className="text-lg font-bold font-mono">3.8%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-border shadow-sm flex items-center gap-4">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
            <PieChart className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Cart Abandonment</p>
            <p className="text-lg font-bold font-mono">24.5%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border shadow-sm p-6 min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold">Revenue Forecast & Heatmap</h3>
            <div className="text-sm border border-border rounded-lg px-3 py-1 text-gray-500">Q3 2026</div>
          </div>
          <div className="flex items-center justify-center h-64 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
             <BarChart3 className="mr-2 h-8 w-8 text-gray-300" /> Advanced Chart Placeholder
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
          <h3 className="font-semibold mb-6">Recent Orders</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors rounded-lg px-2 -mx-2">
                <div>
                  <p className="font-medium text-sm">Order #ORD-{Math.floor(Math.random() * 10000)}</p>
                  <p className="text-xs text-gray-500 mt-1">Just now</p>
                </div>
                <span className="font-mono text-sm font-semibold">${(Math.random() * 1000 + 100).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
            View All Orders
          </button>
        </div>
      </div>
    </div>
  );
}

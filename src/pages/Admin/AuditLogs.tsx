import { useState, useEffect } from "react";
import { Search, Filter, Shield, Activity, HardDrive, ShoppingCart, User, Tag, Ticket, Settings } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { auditService } from "../../services/auditService";
import { ActivityLog } from "../../domain/models";

export default function AdminAuditLogs() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [search, setSearch] = useState("");
  const [entityFilter, setEntityFilter] = useState("");

  const loadLogs = async (currentPage = 1, currentSearch = search, currentEntity = entityFilter) => {
    setLoading(true);
    try {
      const filters: any = {};
      if (currentSearch) filters.search = currentSearch;
      if (currentEntity) filters.entityType = currentEntity;
      
      const result = await auditService.getLogs(currentPage, 20, filters);
      setLogs(result.data);
      setHasMore(result.hasMore);
    } catch (error) {
      console.error("Failed to load audit logs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs(page, search, entityFilter);
  }, [page, search, entityFilter]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1); // Reset page on new search
  };

  const handleEntityFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setEntityFilter(e.target.value);
    setPage(1);
  };

  const getEntityIcon = (type: string) => {
    switch (type) {
      case 'product': return <HardDrive className="h-4 w-4" />;
      case 'inventory': return <Activity className="h-4 w-4" />;
      case 'order': return <ShoppingCart className="h-4 w-4" />;
      case 'user': return <User className="h-4 w-4" />;
      case 'coupon': return <Ticket className="h-4 w-4" />;
      case 'promotion': return <Tag className="h-4 w-4" />;
      case 'settings': return <Settings className="h-4 w-4" />;
      default: return <Shield className="h-4 w-4" />;
    }
  };

  const getEntityColor = (type: string) => {
    switch (type) {
      case 'product': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'inventory': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'order': return 'bg-green-100 text-green-700 border-green-200';
      case 'user': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold">Audit Logs</h2>
          <p className="text-gray-500 mt-1">Track all administrative actions across the platform.</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search logs by action, details, or user..."
              value={search}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-white"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select 
              value={entityFilter}
              onChange={handleEntityFilter}
              className="w-full sm:w-auto border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black bg-white"
            >
              <option value="">All Entities</option>
              <option value="product">Products</option>
              <option value="inventory">Inventory</option>
              <option value="order">Orders</option>
              <option value="user">Users</option>
              <option value="settings">Settings</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Timestamp</th>
                <th className="px-6 py-4 font-medium">User</th>
                <th className="px-6 py-4 font-medium">Entity</th>
                <th className="px-6 py-4 font-medium">Action</th>
                <th className="px-6 py-4 font-medium">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading && logs.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Loading logs...</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No audit logs found.</td></tr>
              ) : logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                    {log.timestamp.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{log.userName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${getEntityColor(log.entityType)}`}>
                      {getEntityIcon(log.entityType)}
                      <span className="capitalize">{log.entityType}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900 capitalize">{log.action.replace('_', ' ')}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 max-w-md truncate" title={log.details}>
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between text-sm text-gray-500">
          <div>Showing page {page}</div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
            >
              Previous
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              disabled={!hasMore}
              onClick={() => setPage(p => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

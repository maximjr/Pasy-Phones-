import { useState, useEffect } from "react";
import { Search, Filter, ArrowUpRight, ArrowDownRight, PackageMinus, RotateCcw, Box, Plus, History, X } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Product, InventoryAdjustment } from "../../domain/models";
import { productRepository } from "../../repositories/productRepository";
import { inventoryRepository } from "../../repositories/inventoryRepository";
import { Input } from "../../components/ui/Input";
import { useAuth } from "../../contexts/AuthContext";
import { auditService } from "../../services/auditService";
import { Helmet } from "react-helmet-async";

export default function AdminInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { user } = useAuth();
  
  const [adjustForm, setAdjustForm] = useState({
    quantityChange: 0,
    type: 'increase' as InventoryAdjustment['type'],
    reason: ''
  });

  const loadInventory = async () => {
    setLoading(true);
    try {
      const result = await productRepository.getProducts(1, 50);
      setProducts(result.data || []);
    } catch (error) {
      console.error("Failed to load inventory", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const openAdjustModal = (product: Product) => {
    setSelectedProduct(product);
    setAdjustForm({
      quantityChange: 0,
      type: 'increase',
      reason: ''
    });
    setIsAdjustModalOpen(true);
  };

  const handleAdjustSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    try {
      let change = adjustForm.quantityChange;
      if (adjustForm.type === 'reduce' || adjustForm.type === 'damaged') {
        change = -Math.abs(change);
      } else {
        change = Math.abs(change);
      }

      const adjustedBy = user?.displayName || "Admin User";

      await inventoryRepository.adjustStock(
        selectedProduct.id, 
        change, 
        adjustForm.reason, 
        adjustForm.type, 
        adjustedBy
      );
      
      if (user) {
        await auditService.logAction(
          user.id,
          adjustedBy,
          "adjusted_stock",
          "inventory",
          selectedProduct.id,
          `Adjusted stock for ${selectedProduct.name} by ${change}. Reason: ${adjustForm.reason}`
        );
      }
      
      setIsAdjustModalOpen(false);
      loadInventory();
    } catch (error: any) {
      alert(error.message || "Failed to adjust stock");
    }
  };

  const displayProducts = products;

  return (
    <div className="space-y-8">
      <Helmet>
        <title>Inventory | PASSY PHONES Admin</title>
      </Helmet>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold">Inventory</h2>
          <p className="text-gray-500 mt-1">Track stock levels across multiple warehouses and locations.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white">
            <RotateCcw className="h-4 w-4 mr-2" />
            Sync Stock
          </Button>
          <Button>
            <PackageMinus className="h-4 w-4 mr-2" />
            Receive Transfer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
            <Box className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Units</p>
            <h3 className="text-2xl font-bold mt-1">1,248</h3>
            <p className="text-sm text-green-600 font-medium flex items-center mt-1">
              <ArrowUpRight className="h-4 w-4 mr-1" /> +12% this month
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
            <ArrowDownRight className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Low Stock Variants</p>
            <h3 className="text-2xl font-bold mt-1">24</h3>
            <p className="text-sm text-gray-500 mt-1">Need reordering soon</p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center shrink-0">
            <PackageMinus className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Out of Stock</p>
            <h3 className="text-2xl font-bold mt-1">8</h3>
            <p className="text-sm text-red-600 font-medium mt-1">Action required</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search inventory..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-white"
            />
          </div>
          <div className="flex gap-2">
            <select className="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black bg-white">
              <option>All Locations</option>
              <option>Main Warehouse</option>
              <option>Retail Store 1</option>
            </select>
            <Button variant="outline" size="sm" className="bg-white">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Product / SKU</th>
                <th className="px-6 py-4 font-medium text-right">Available</th>
                <th className="px-6 py-4 font-medium text-right">Reserved</th>
                <th className="px-6 py-4 font-medium text-right">On Hand</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Update Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {displayProducts.map((product) => {
                const onHand = product.quantity + product.reservedStock;
                return (
                  <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{product.name}</div>
                      <div className="text-xs text-gray-500 font-mono mt-1">{product.sku}</div>
                    </td>
                    <td className="px-6 py-4 font-medium text-right text-gray-900">
                      {product.quantity}
                    </td>
                    <td className="px-6 py-4 text-right text-gray-500">
                      {product.reservedStock}
                    </td>
                    <td className="px-6 py-4 text-right text-gray-900">
                      {onHand}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        product.stockStatus === 'in_stock' ? 'bg-green-100 text-green-800' : 
                        product.stockStatus === 'low_stock' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {product.stockStatus.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button size="sm" variant="outline" onClick={() => openAdjustModal(product as any)}>Adjust</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adjust Stock Modal */}
      {isAdjustModalOpen && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-xl font-bold">Adjust Inventory</h3>
              <button onClick={() => setIsAdjustModalOpen(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6 pb-6 border-b border-gray-100">
                <h4 className="font-medium">{selectedProduct.name}</h4>
                <p className="text-sm text-gray-500 font-mono mt-1">{selectedProduct.sku}</p>
                <div className="flex gap-4 mt-4 text-sm">
                  <div>
                    <span className="text-gray-500">Current Stock: </span>
                    <span className="font-bold">{selectedProduct.quantity || (selectedProduct as any).stock || 0}</span>
                  </div>
                </div>
              </div>
              
              <form id="adjustForm" onSubmit={handleAdjustSubmit} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-900">Adjustment Type</label>
                  <select 
                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2"
                    value={adjustForm.type}
                    onChange={e => setAdjustForm({...adjustForm, type: e.target.value as any})}
                  >
                    <option value="increase">Receive Stock (Increase)</option>
                    <option value="reduce">Manual Count (Reduce)</option>
                    <option value="damaged">Damaged / Write-off</option>
                    <option value="returned">Customer Return (Increase)</option>
                  </select>
                </div>
                
                <Input 
                  label="Quantity to Adjust" 
                  type="number" 
                  min="1"
                  required 
                  value={adjustForm.quantityChange}
                  onChange={e => setAdjustForm({...adjustForm, quantityChange: Number(e.target.value)})}
                />
                
                <Input 
                  label="Reason / Notes" 
                  type="text" 
                  required 
                  value={adjustForm.reason}
                  onChange={e => setAdjustForm({...adjustForm, reason: e.target.value})}
                  placeholder="e.g. Received new shipment from supplier"
                />
              </form>
            </div>
            
            <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setIsAdjustModalOpen(false)}>Cancel</Button>
              <Button type="submit" form="adjustForm">Confirm Adjustment</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

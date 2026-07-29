import { useState, useEffect } from "react";
import { Plus, Search, Filter, Edit2, Trash2, MoreVertical, FileText, X } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { productRepository } from "../../repositories/productRepository";
import { Product } from "../../domain/models";
import { useAuth } from "../../contexts/AuthContext";
import { auditService } from "../../services/auditService";
import { Helmet } from "react-helmet-async";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const { user } = useAuth();
  
  // Form State
  const [formData, setFormData] = useState({
    name: "", sku: "", brand: "", category: "", price: 0, stock: 0, status: "draft" as any
  });

  const loadProducts = async () => {
    setLoading(true);
    try {
      const result = await productRepository.getProducts(1, 10);
      setProducts(result.data || []);
    } catch (error) {
      console.error("Failed to load products", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({ name: "", sku: "", brand: "", category: "", price: 0, stock: 0, status: "draft" });
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      sku: product.sku,
      brand: product.brand,
      category: product.category,
      price: product.sellingPrice || (product as any).price || 0,
      stock: product.quantity || (product as any).stock || 0,
      status: product.status as any
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      const product = products.find(p => p.id === id);
      await productRepository.deleteProduct(id);
      
      if (user && product) {
        await auditService.logAction(
          user.id,
          user.displayName || "Admin",
          "deleted",
          "product",
          id,
          `Deleted product ${product.name}`
        );
      }
      
      loadProducts();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      await productRepository.updateProduct(editingProduct.id, {
        ...formData,
        sellingPrice: formData.price,
        quantity: formData.stock
      } as any);
      
      if (user) {
        await auditService.logAction(
          user.id,
          user.displayName || "Admin",
          "updated",
          "product",
          editingProduct.id,
          `Updated product ${formData.name}`
        );
      }
    } else {
      const newProduct = await productRepository.createProduct({
        ...formData,
        model: formData.name,
        slug: formData.name.toLowerCase().replace(/ /g, '-'),
        costPrice: formData.price * 0.7,
        sellingPrice: formData.price,
        taxClass: "standard",
        barcode: formData.sku,
        quantity: formData.stock,
        reservedStock: 0,
        minStock: 5,
        maxStock: 100,
        stockStatus: formData.stock > 0 ? "in_stock" : "out_of_stock",
        mainImage: "placeholder.jpg",
        gallery: [],
        status: formData.status
      });
      
      if (user) {
        await auditService.logAction(
          user.id,
          user.displayName || "Admin",
          "created",
          "product",
          newProduct.id,
          `Created product ${formData.name}`
        );
      }
    }
    setIsModalOpen(false);
    loadProducts();
  };

  const displayProducts = products;

  return (
    <div className="space-y-8">
      <Helmet>
        <title>Products | PASSY PHONES Admin</title>
      </Helmet>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold">Products</h2>
          <p className="text-gray-500 mt-1">Manage your catalog, pricing, and variants.</p>
        </div>
        <Button className="shrink-0" onClick={openAddModal}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all bg-white"
            />
          </div>
          <Button variant="outline" size="sm" className="bg-white">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">SKU</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Stock</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={7} className="text-center py-8 text-gray-500">Loading...</td></tr>
              ) : displayProducts.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-8 text-gray-500">No products found. Add one!</td></tr>
              ) : displayProducts.map((product: any) => (
                <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 shrink-0">
                        <FileText className="h-4 w-4 text-gray-400" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-500">{product.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{product.sku}</td>
                  <td className="px-6 py-4 text-gray-600">{product.category}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">${(product.sellingPrice || product.price || 0).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${(product.quantity || product.stock) > 10 ? 'bg-green-500' : (product.quantity || product.stock) > 0 ? 'bg-orange-500' : 'bg-red-500'}`} />
                      <span className="text-gray-600">{(product.quantity || product.stock)} in stock</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEditModal(product)} className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-xl font-bold">{editingProduct ? "Edit Product" : "Add Product"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar">
              <form id="productForm" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input 
                    label="Product Name" 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                  />
                  <Input 
                    label="SKU" 
                    required 
                    value={formData.sku} 
                    onChange={e => setFormData({...formData, sku: e.target.value})} 
                  />
                  <Input 
                    label="Brand" 
                    required 
                    value={formData.brand} 
                    onChange={e => setFormData({...formData, brand: e.target.value})} 
                  />
                  <Input 
                    label="Category" 
                    required 
                    value={formData.category} 
                    onChange={e => setFormData({...formData, category: e.target.value})} 
                  />
                  <Input 
                    label="Selling Price ($)" 
                    type="number" 
                    required 
                    value={formData.price} 
                    onChange={e => setFormData({...formData, price: Number(e.target.value)})} 
                  />
                  <Input 
                    label="Stock Quantity" 
                    type="number" 
                    required 
                    value={formData.stock} 
                    onChange={e => setFormData({...formData, stock: Number(e.target.value)})} 
                  />
                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-sm font-medium text-gray-900">Status</label>
                    <select 
                      className="flex h-12 w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      value={formData.status}
                      onChange={e => setFormData({...formData, status: e.target.value as any})}
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button type="submit" form="productForm">
                {editingProduct ? "Save Changes" : "Create Product"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

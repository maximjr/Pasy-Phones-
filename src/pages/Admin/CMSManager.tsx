import { useState } from 'react';
import { LayoutDashboard, Image as ImageIcon, Type, List, FileText, Settings, Plus, Edit2, Trash2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const cmsModules = [
  { id: 'banners', name: 'Banner Manager', icon: ImageIcon },
  { id: 'hero', name: 'Hero Sections', icon: LayoutDashboard },
  { id: 'promo', name: 'Promotional Cards', icon: ImageIcon },
  { id: 'layout', name: 'Homepage Layout', icon: LayoutDashboard },
  { id: 'faq', name: 'FAQ Manager', icon: List },
  { id: 'blog', name: 'Blog Manager', icon: FileText },
  { id: 'policy', name: 'Policy Pages', icon: FileText },
  { id: 'nav', name: 'Navigation Editor', icon: Settings },
  { id: 'footer', name: 'Footer Manager', icon: Settings },
];

const mockBanners = [
  { id: 1, title: 'Summer Sale 2026', status: 'Active', position: 'Homepage Top' },
  { id: 2, title: 'New iPhone Launch', status: 'Scheduled', position: 'Category Header' },
  { id: 3, title: 'Free Shipping Promo', status: 'Draft', position: 'Checkout' },
];

export default function CMSManager() {
  const [activeModule, setActiveModule] = useState('banners');

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
      <Helmet>
        <title>CMS Manager | PASSY PHONES Admin</title>
      </Helmet>
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-gray-50 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="font-bold text-gray-900">CMS Modules</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {cmsModules.map(module => (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeModule === module.id 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <module.icon className="h-4 w-4" />
              {module.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {cmsModules.find(m => m.id === activeModule)?.name}
            </h2>
            <p className="text-sm text-gray-500 mt-1">Manage content and layout configuration.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90">
            <Plus className="h-4 w-4" /> Create New
          </button>
        </div>
        
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50/50">
          {activeModule === 'banners' ? (
            <div className="bg-white rounded-xl border border-border overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-border text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">Banner Title</th>
                    <th className="px-6 py-4 font-medium">Position</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {mockBanners.map(banner => (
                    <tr key={banner.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">{banner.title}</td>
                      <td className="px-6 py-4 text-gray-500">{banner.position}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          banner.status === 'Active' ? 'bg-green-100 text-green-800' :
                          banner.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {banner.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-gray-200 rounded-2xl">
              <Type className="h-12 w-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">Select a module</h3>
              <p className="text-gray-500 max-w-sm">
                This section is currently using the mock data repository. Integration with headless CMS / Firestore is planned for Phase 4.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

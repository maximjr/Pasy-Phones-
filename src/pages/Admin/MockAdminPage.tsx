import { FileText } from "lucide-react";

export default function MockAdminPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold">{title}</h2>
        <p className="text-gray-500 mt-1">{description}</p>
      </div>
      
      <div className="bg-white rounded-2xl border border-border shadow-sm p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <FileText className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title} Module</h3>
        <p className="text-gray-500 max-w-md">
          This enterprise module is currently operating with mock data services. 
          Full API integration is scheduled for Phase 4.
        </p>
        <button className="mt-8 px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-xl transition-colors">
          View Documentation
        </button>
      </div>
    </div>
  );
}

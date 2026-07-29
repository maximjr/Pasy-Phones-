import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface CustomerModuleProps {
  title: string;
  description: string;
  icon: ReactNode;
  children?: ReactNode;
}

export default function CustomerModule({ title, description, icon, children }: CustomerModuleProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[2rem] border border-border shadow-sm overflow-hidden min-h-[400px] flex flex-col"
    >
      <div className="p-8 border-b border-border bg-gray-50/50 flex items-start gap-4">
        <div className="w-12 h-12 bg-white rounded-xl border border-border flex items-center justify-center shrink-0 shadow-sm">
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold text-gray-900">{title}</h2>
          <p className="text-gray-500 mt-1">{description}</p>
        </div>
      </div>
      <div className="p-8 flex-1 flex flex-col">
        {children ? (
          children
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm mx-auto opacity-60">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              {icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No records found</h3>
            <p className="text-sm text-gray-500">There is currently no data available for this module. Your activity will appear here.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

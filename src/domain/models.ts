export type AdminRole = 
  | 'super_admin' 
  | 'store_owner' 
  | 'inventory_manager' 
  | 'sales_manager' 
  | 'support' 
  | 'marketing' 
  | 'staff';

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: 'customer' | AdminRole;
  createdAt: Date;
  lastLoginAt: Date;
  isActive?: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: string;
  model: string;
  
  // Pricing
  costPrice: number;
  sellingPrice: number;
  discountPrice?: number;
  taxClass: string;
  
  // Inventory
  sku: string;
  barcode: string;
  quantity: number;
  reservedStock: number;
  minStock: number;
  maxStock: number;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
  
  // Specifications
  storage?: string;
  ram?: string;
  processor?: string;
  camera?: string;
  battery?: string;
  screenSize?: string;
  displayType?: string;
  os?: string;
  network?: string;
  simType?: string;
  
  // Media
  mainImage: string;
  gallery: string[];
  videoUrl?: string;
  
  // SEO
  metaTitle?: string;
  metaDescription?: string;
  
  // Status
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entityType: 'product' | 'order' | 'inventory' | 'coupon' | 'promotion' | 'user' | 'settings';
  entityId: string;
  details: string;
  timestamp: Date;
}

export interface InventoryAdjustment {
  id: string;
  productId: string;
  type: 'increase' | 'reduce' | 'damaged' | 'returned' | 'incoming' | 'reserved';
  quantity: number;
  reason: string;
  adjustedBy: string;
  timestamp: Date;
}

export interface Order {
  id: string;
  userId: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress: Address;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  sku: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

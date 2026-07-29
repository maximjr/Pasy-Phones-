import { Product, PaginatedResult } from '../domain/models';

export interface IProductRepository {
  getProducts(page: number, limit: number, filters?: any): Promise<PaginatedResult<Product>>;
  getProductById(id: string): Promise<Product | null>;
  createProduct(product: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product>;
  updateProduct(id: string, product: Partial<Product>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
}

let mockProducts: Product[] = [];

export class MockProductRepository implements IProductRepository {
  async getProducts(page: number, limit: number, filters?: any): Promise<PaginatedResult<Product>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    const result = [...mockProducts];
    const total = result.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    return {
      data: result.slice(startIndex, endIndex),
      total,
      page,
      limit,
      hasMore: endIndex < total
    };
  }

  async getProductById(id: string): Promise<Product | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProducts.find(p => p.id === id) || null;
  }

  async createProduct(productData: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product> {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newProduct: Product = {
      ...productData,
      id: `prod_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    mockProducts.push(newProduct);
    return newProduct;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) throw new Error("Product not found");
    const updatedProduct = {
      ...mockProducts[index],
      ...updates,
      updatedAt: new Date()
    };
    mockProducts[index] = updatedProduct;
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    mockProducts = mockProducts.filter(p => p.id !== id);
  }
}

export const productRepository = new MockProductRepository();

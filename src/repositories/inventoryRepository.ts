import { InventoryAdjustment, Product } from "../domain/models";
import { productRepository } from "./productRepository";

let mockAdjustments: InventoryAdjustment[] = [];

export interface IInventoryRepository {
  adjustStock(productId: string, quantityChange: number, reason: string, type: InventoryAdjustment['type'], adjustedBy: string): Promise<Product>;
  getHistory(productId?: string): Promise<InventoryAdjustment[]>;
}

export class MockInventoryRepository implements IInventoryRepository {
  async adjustStock(productId: string, quantityChange: number, reason: string, type: InventoryAdjustment['type'], adjustedBy: string): Promise<Product> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const product = await productRepository.getProductById(productId);
    if (!product) throw new Error("Product not found");

    const newQuantity = (product.quantity || (product as any).stock || 0) + quantityChange;
    if (newQuantity < 0) throw new Error("Stock cannot be negative");

    // Update product
    const updated = await productRepository.updateProduct(productId, { quantity: newQuantity } as any);

    // Record history
    const adjustment: InventoryAdjustment = {
      id: `adj_${Math.random().toString(36).substr(2, 9)}`,
      productId,
      type,
      quantity: quantityChange,
      reason,
      adjustedBy,
      timestamp: new Date()
    };
    
    mockAdjustments.push(adjustment);
    return updated;
  }

  async getHistory(productId?: string): Promise<InventoryAdjustment[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    if (productId) {
      return mockAdjustments.filter(a => a.productId === productId).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    }
    return [...mockAdjustments].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }
}

export const inventoryRepository = new MockInventoryRepository();

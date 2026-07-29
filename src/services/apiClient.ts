import { env } from '../config/env';
import { logger } from '../utils/logger';

// Mock API Client Interface
export interface ApiClient {
  get<T>(url: string, params?: Record<string, any>): Promise<T>;
  post<T>(url: string, data?: any): Promise<T>;
  put<T>(url: string, data?: any): Promise<T>;
  delete<T>(url: string): Promise<T>;
}

// Concrete Mock Implementation
class MockApiClient implements ApiClient {
  private baseUrl = env.API_URL;

  async get<T>(url: string, params?: Record<string, any>): Promise<T> {
    logger.debug(`[Mock API GET] ${this.baseUrl}${url}`, params);
    return Promise.resolve({} as T);
  }

  async post<T>(url: string, data?: any): Promise<T> {
    logger.debug(`[Mock API POST] ${this.baseUrl}${url}`, data);
    return Promise.resolve({} as T);
  }

  async put<T>(url: string, data?: any): Promise<T> {
    logger.debug(`[Mock API PUT] ${this.baseUrl}${url}`, data);
    return Promise.resolve({} as T);
  }

  async delete<T>(url: string): Promise<T> {
    logger.debug(`[Mock API DELETE] ${this.baseUrl}${url}`);
    return Promise.resolve({} as T);
  }
}

export const apiClient = new MockApiClient();

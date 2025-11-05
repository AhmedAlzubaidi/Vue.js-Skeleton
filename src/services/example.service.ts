import { apiClient } from './api-client'
import type { ApiResponse, PaginatedResponse, PaginationParams } from '@/types'

/**
 * Example entity interface
 */
export interface ExampleItem {
  id: string
  title: string
  description: string
  createdAt: string
  updatedAt: string
}

/**
 * Example service for API calls
 * This demonstrates the pattern for creating service modules
 */
export const exampleService = {
  /**
   * Get all items with pagination
   */
  async getAll(params?: PaginationParams): Promise<PaginatedResponse<ExampleItem>> {
    return apiClient.get<PaginatedResponse<ExampleItem>>('/examples', {
      params: params as Record<string, string | number | boolean>
    })
  },

  /**
   * Get single item by ID
   */
  async getById(id: string): Promise<ApiResponse<ExampleItem>> {
    return apiClient.get<ApiResponse<ExampleItem>>(`/examples/${id}`)
  },

  /**
   * Create new item
   */
  async create(data: Omit<ExampleItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<ExampleItem>> {
    return apiClient.post<ApiResponse<ExampleItem>>('/examples', data)
  },

  /**
   * Update existing item
   */
  async update(id: string, data: Partial<Omit<ExampleItem, 'id' | 'createdAt' | 'updatedAt'>>): Promise<ApiResponse<ExampleItem>> {
    return apiClient.put<ApiResponse<ExampleItem>>(`/examples/${id}`, data)
  },

  /**
   * Delete item
   */
  async delete(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<ApiResponse<void>>(`/examples/${id}`)
  }
}

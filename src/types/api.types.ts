/**
 * Core API types and interfaces
 */

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface ApiError {
  message: string
  code?: string
  statusCode?: number
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

export interface PaginationMeta {
  currentPage: number
  lastPage: number
  perPage: number
  total: number
  from: number
  to: number
}

export interface PaginationParams {
  page?: number
  perPage?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface ApiRequestConfig {
  headers?: Record<string, string>
  params?: Record<string, string | number | boolean>
  timeout?: number
}

/**
 * HTTP Methods
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/**
 * API Client interface
 */
export interface ApiClient {
  get<T>(url: string, config?: ApiRequestConfig): Promise<T>
  post<T>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<T>
  put<T>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<T>
  patch<T>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<T>
  delete<T>(url: string, config?: ApiRequestConfig): Promise<T>
}

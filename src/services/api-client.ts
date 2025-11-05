import type { ApiClient, ApiRequestConfig, ApiError } from '@/types'
import { env } from '@/config/env'

/**
 * Custom API Error class
 */
export class ApiClientError extends Error implements ApiError {
  constructor(
    message: string,
    public statusCode?: number,
    public code?: string,
    public errors?: Record<string, string[]>
  ) {
    super(message)
    this.name = 'ApiClientError'
  }
}

/**
 * HTTP API Client implementation
 */
class HttpClient implements ApiClient {
  private baseURL: string
  private defaultHeaders: Record<string, string>

  constructor(baseURL: string) {
    this.baseURL = baseURL
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    }
  }

  /**
   * Set authorization token
   */
  setAuthToken(token: string): void {
    this.defaultHeaders['Authorization'] = `Bearer ${token}`
  }

  /**
   * Remove authorization token
   */
  removeAuthToken(): void {
    delete this.defaultHeaders['Authorization']
  }

  /**
   * Build full URL
   */
  private buildUrl(url: string, params?: Record<string, string | number | boolean>): string {
    const fullUrl = url.startsWith('http') ? url : `${this.baseURL}${url}`

    if (!params) return fullUrl

    const searchParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, String(value))
    })

    return `${fullUrl}?${searchParams.toString()}`
  }

  /**
   * Handle API response
   */
  private async handleResponse<T>(response: Response): Promise<T> {
    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')

    if (!response.ok) {
      const errorData = isJson ? await response.json() : { message: response.statusText }

      throw new ApiClientError(
        errorData.message || 'An error occurred',
        response.status,
        errorData.code,
        errorData.errors
      )
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return {} as T
    }

    return isJson ? await response.json() : ({} as T)
  }

  /**
   * Make HTTP request
   */
  private async request<T>(
    method: string,
    url: string,
    data?: unknown,
    config?: ApiRequestConfig
  ): Promise<T> {
    const headers = {
      ...this.defaultHeaders,
      ...config?.headers
    }

    const fullUrl = this.buildUrl(url, config?.params)

    const options: RequestInit = {
      method,
      headers,
      signal: config?.timeout ? AbortSignal.timeout(config.timeout) : undefined
    }

    if (data) {
      options.body = JSON.stringify(data)
    }

    try {
      const response = await fetch(fullUrl, options)
      return await this.handleResponse<T>(response)
    } catch (error) {
      if (error instanceof ApiClientError) {
        throw error
      }

      // Handle network errors
      if (error instanceof TypeError) {
        throw new ApiClientError('Network error occurred', undefined, 'NETWORK_ERROR')
      }

      // Handle timeout
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new ApiClientError('Request timeout', undefined, 'TIMEOUT')
      }

      throw new ApiClientError('An unexpected error occurred')
    }
  }

  async get<T>(url: string, config?: ApiRequestConfig): Promise<T> {
    return this.request<T>('GET', url, undefined, config)
  }

  async post<T>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<T> {
    return this.request<T>('POST', url, data, config)
  }

  async put<T>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<T> {
    return this.request<T>('PUT', url, data, config)
  }

  async patch<T>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<T> {
    return this.request<T>('PATCH', url, data, config)
  }

  async delete<T>(url: string, config?: ApiRequestConfig): Promise<T> {
    return this.request<T>('DELETE', url, undefined, config)
  }
}

/**
 * Export singleton instance
 */
export const apiClient = new HttpClient(env.apiBaseUrl)

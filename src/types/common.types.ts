/**
 * Common types used across the application
 */

/**
 * Async data states
 */
export type AsyncDataState = 'idle' | 'loading' | 'success' | 'error'

/**
 * Generic async data wrapper
 */
export interface AsyncData<T> {
  data: T | null
  state: AsyncDataState
  error: Error | null
}

/**
 * Theme types
 */
export type Theme = 'light' | 'dark' | 'system'

/**
 * Toast notification types
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
}

/**
 * Form field state
 */
export interface FieldState {
  value: unknown
  touched: boolean
  dirty: boolean
  error: string | null
}

/**
 * Modal state
 */
export interface ModalState {
  isOpen: boolean
  title?: string
  content?: string
}

/**
 * Dropdown option
 */
export interface SelectOption<T = string> {
  label: string
  value: T
  disabled?: boolean
}

/**
 * Sort direction
 */
export type SortDirection = 'asc' | 'desc'

/**
 * Generic ID types
 */
export type ID = string | number

/**
 * Timestamp types
 */
export interface Timestamps {
  createdAt: string
  updatedAt: string
}

/**
 * User-facing error
 */
export interface UserError {
  title: string
  message: string
  code?: string
}

/**
 * Navigation item
 */
export interface NavigationItem {
  label: string
  to: string
  icon?: string
  children?: NavigationItem[]
  meta?: Record<string, unknown>
}

/**
 * Breadcrumb item
 */
export interface BreadcrumbItem {
  label: string
  to?: string
}

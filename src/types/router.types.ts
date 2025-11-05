/**
 * Router types and route definitions
 */
import type { RouteRecordRaw } from 'vue-router'

/**
 * Route names enum for type safety
 */
export enum RouteNames {
  Home = 'home',
  About = 'about',
  NotFound = 'not-found',
  // Add more route names as needed
}

/**
 * Route meta information
 */
export interface RouteMeta {
  requiresAuth?: boolean
  roles?: string[]
  title?: string
  layout?: 'default' | 'auth' | 'blank'
  showInNav?: boolean
  icon?: string
}

/**
 * Typed route record
 */
export interface TypedRouteRecordRaw extends Omit<RouteRecordRaw, 'meta' | 'children'> {
  meta?: RouteMeta
  children?: TypedRouteRecordRaw[]
}

/**
 * Route location with typed params
 */
export interface TypedRouteLocation<T extends Record<string, string> = Record<string, string>> {
  name: RouteNames
  params?: T
  query?: Record<string, string | string[]>
  hash?: string
}

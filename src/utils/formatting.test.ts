import { describe, it, expect } from 'vitest'
import {
  formatDate,
  formatCurrency,
  truncate,
  capitalize,
  titleCase,
  formatFileSize
} from './formatting'

describe('formatting utilities', () => {
  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15')
      const formatted = formatDate(date)
      expect(formatted).toContain('January')
      expect(formatted).toContain('2024')
    })
  })

  describe('formatCurrency', () => {
    it('should format USD correctly', () => {
      const result = formatCurrency(1234.56)
      expect(result).toContain('1,234.56')
    })

    it('should handle zero', () => {
      const result = formatCurrency(0)
      expect(result).toContain('0')
    })
  })

  describe('truncate', () => {
    it('should truncate long strings', () => {
      const result = truncate('Hello World', 5)
      expect(result).toBe('Hello...')
    })

    it('should not truncate short strings', () => {
      const result = truncate('Hi', 5)
      expect(result).toBe('Hi')
    })

    it('should use custom suffix', () => {
      const result = truncate('Hello World', 5, '---')
      expect(result).toBe('Hello---')
    })
  })

  describe('capitalize', () => {
    it('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello')
      expect(capitalize('world')).toBe('World')
    })

    it('should handle empty string', () => {
      expect(capitalize('')).toBe('')
    })
  })

  describe('titleCase', () => {
    it('should convert to title case', () => {
      expect(titleCase('hello world')).toBe('Hello World')
      expect(titleCase('the quick brown fox')).toBe('The Quick Brown Fox')
    })
  })

  describe('formatFileSize', () => {
    it('should format bytes correctly', () => {
      expect(formatFileSize(0)).toBe('0 Bytes')
      expect(formatFileSize(1024)).toBe('1 KB')
      expect(formatFileSize(1024 * 1024)).toBe('1 MB')
    })
  })
})

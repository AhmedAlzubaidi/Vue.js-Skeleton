import { describe, it, expect } from 'vitest'
import {
  isEmpty,
  isValidEmail,
  isValidUrl,
  isAlpha,
  isAlphanumeric,
  validatePasswordStrength
} from './validation'

describe('validation utilities', () => {
  describe('isEmpty', () => {
    it('should detect empty values', () => {
      expect(isEmpty(null)).toBe(true)
      expect(isEmpty(undefined)).toBe(true)
      expect(isEmpty('')).toBe(true)
      expect(isEmpty('   ')).toBe(true)
      expect(isEmpty([])).toBe(true)
      expect(isEmpty({})).toBe(true)
    })

    it('should detect non-empty values', () => {
      expect(isEmpty('hello')).toBe(false)
      expect(isEmpty([1, 2])).toBe(false)
      expect(isEmpty({ key: 'value' })).toBe(false)
    })
  })

  describe('isValidEmail', () => {
    it('should validate correct emails', () => {
      expect(isValidEmail('test@example.com')).toBe(true)
      expect(isValidEmail('user.name@domain.co.uk')).toBe(true)
    })

    it('should reject invalid emails', () => {
      expect(isValidEmail('invalid')).toBe(false)
      expect(isValidEmail('test@')).toBe(false)
      expect(isValidEmail('@example.com')).toBe(false)
    })
  })

  describe('isValidUrl', () => {
    it('should validate correct URLs', () => {
      expect(isValidUrl('https://example.com')).toBe(true)
      expect(isValidUrl('http://localhost:3000')).toBe(true)
    })

    it('should reject invalid URLs', () => {
      expect(isValidUrl('not a url')).toBe(false)
      expect(isValidUrl('ftp://example.com')).toBe(false)
    })
  })

  describe('isAlpha', () => {
    it('should validate alphabetic strings', () => {
      expect(isAlpha('abc')).toBe(true)
      expect(isAlpha('ABC')).toBe(true)
    })

    it('should reject non-alphabetic strings', () => {
      expect(isAlpha('abc123')).toBe(false)
      expect(isAlpha('abc-def')).toBe(false)
    })
  })

  describe('isAlphanumeric', () => {
    it('should validate alphanumeric strings', () => {
      expect(isAlphanumeric('abc123')).toBe(true)
      expect(isAlphanumeric('ABC')).toBe(true)
    })

    it('should reject non-alphanumeric strings', () => {
      expect(isAlphanumeric('abc-123')).toBe(false)
      expect(isAlphanumeric('hello world')).toBe(false)
    })
  })

  describe('validatePasswordStrength', () => {
    it('should validate strong passwords', () => {
      const result = validatePasswordStrength('StrongP@ss123')
      expect(result.isValid).toBe(true)
      expect(result.strength).toBe('strong')
    })

    it('should detect weak passwords', () => {
      const result = validatePasswordStrength('weak')
      expect(result.isValid).toBe(false)
      expect(result.strength).toBe('weak')
    })

    it('should check all requirements', () => {
      const result = validatePasswordStrength('Test123!')
      expect(result.requirements.minLength).toBe(true)
      expect(result.requirements.hasUpperCase).toBe(true)
      expect(result.requirements.hasLowerCase).toBe(true)
      expect(result.requirements.hasNumber).toBe(true)
      expect(result.requirements.hasSpecialChar).toBe(true)
    })
  })
})

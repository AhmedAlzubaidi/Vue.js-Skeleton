import { describe, it, expect } from 'vitest'
import { useCounter } from './useCounter'

describe('useCounter', () => {
  it('should initialize with default value', () => {
    const { count } = useCounter()
    expect(count.value).toBe(0)
  })

  it('should initialize with custom value', () => {
    const { count } = useCounter(10)
    expect(count.value).toBe(10)
  })

  it('should increment count', () => {
    const { count, increment } = useCounter()
    increment()
    expect(count.value).toBe(1)
  })

  it('should decrement count', () => {
    const { count, decrement } = useCounter(5)
    decrement()
    expect(count.value).toBe(4)
  })

  it('should reset to initial value', () => {
    const { count, increment, reset } = useCounter(10)
    increment()
    increment()
    expect(count.value).toBe(12)
    reset()
    expect(count.value).toBe(10)
  })

  it('should calculate double count', () => {
    const { count, doubleCount, increment } = useCounter()
    expect(doubleCount.value).toBe(0)
    increment()
    expect(doubleCount.value).toBe(2)
  })

  it('should detect even numbers', () => {
    const { count, isEven, increment } = useCounter()
    expect(isEven.value).toBe(true)
    increment()
    expect(isEven.value).toBe(false)
    increment()
    expect(isEven.value).toBe(true)
  })

  it('should set count to specific value', () => {
    const { count, setCount } = useCounter()
    setCount(42)
    expect(count.value).toBe(42)
  })
})

const { 
  calculateTotal, 
  applyDiscount, 
  validateCard 
} = require('../src/payment')

describe('calculateTotal', () => {
  test('calculates total correctly', () => {
    const items = [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 3 }
    ]
    expect(calculateTotal(items)).toBe(350)
  })

  test('throws for empty array', () => {
    expect(() => calculateTotal([])).toThrow()
  })

  test('throws for missing price', () => {
    expect(() => calculateTotal([
      { quantity: 2 }
    ])).toThrow()
  })
})

describe('applyDiscount', () => {
  test('applies 10% discount', () => {
    expect(applyDiscount(100, 10)).toBe(90)
  })

  test('applies 0% discount', () => {
    expect(applyDiscount(100, 0)).toBe(100)
  })

  test('throws for invalid discount', () => {
    expect(() => applyDiscount(100, -5)).toThrow()
    expect(() => applyDiscount(100, 101)).toThrow()
  })
})

describe('validateCard', () => {
  test('validates correct card number', () => {
    expect(validateCard('1234567890123456')).toBe(true)
    expect(validateCard('1234 5678 9012 3456')).toBe(true)
  })

  test('rejects invalid card', () => {
    expect(validateCard('123')).toBe(false)
    expect(validateCard('abcd5678901234567')).toBe(false)
  })
})

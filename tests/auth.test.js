const { 
  validateEmail, 
  hashPassword, 
  generateToken, 
  verifyToken 
} = require('../src/auth')

describe('validateEmail', () => {
  test('returns true for valid email', () => {
    expect(validateEmail('test@example.com')).toBe(true)
    expect(validateEmail('user@domain.co.in')).toBe(true)
  })

  test('returns false for invalid email', () => {
    expect(validateEmail('invalid-email')).toBe(false)
    expect(validateEmail('test@')).toBe(false)
    expect(validateEmail('')).toBe(false)
    expect(validateEmail('test@.')).toBe(false)
  })

  test('handles edge cases', () => {
    expect(validateEmail('a@b.co')).toBe(true)
    expect(validateEmail('@domain.com')).toBe(false)
  })
})

describe('hashPassword', () => {
  test('hashes valid password', () => {
    const hash = hashPassword('securepass123')
    expect(hash).toBeTruthy()
    expect(typeof hash).toBe('string')
  })

  test('throws for short password', () => {
    expect(() => hashPassword('short')).toThrow(
      'Password must be at least 8 characters'
    )
  })

  test('throws for empty password', () => {
    expect(() => hashPassword('')).toThrow()
  })
})

describe('generateToken', () => {
  test('generates valid token', () => {
    const token = generateToken('user123', 'admin')
    expect(token).toBeTruthy()
    expect(typeof token).toBe('string')
  })

  test('throws without userId', () => {
    expect(() => generateToken('', 'admin')).toThrow()
  })

  test('throws without role', () => {
    expect(() => generateToken('user123', '')).toThrow()
  })
})

describe('verifyToken', () => {
  test('verifies valid token', () => {
    const token = generateToken('user123', 'admin')
    const result = verifyToken(token)
    expect(result.valid).toBe(true)
    expect(result.userId).toBe('user123')
    expect(result.role).toBe('admin')
  })

  test('rejects invalid token', () => {
    const result = verifyToken('invalid-token')
    expect(result.valid).toBe(false)
  })

  test('rejects expired token', () => {
    const expiredPayload = {
      userId: 'user123',
      role: 'admin',
      expiresAt: Date.now() - 1000
    }
    const expiredToken = Buffer.from(
      JSON.stringify(expiredPayload)
    ).toString('base64')
    const result = verifyToken(expiredToken)
    expect(result.valid).toBe(false)
    expect(result.reason).toBe('Token expired')
  })
})

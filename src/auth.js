// Authentication utility functions

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

function hashPassword(password) {
  if (password.length < 8) {
    throw new Error(
      'Password must be at least 8 characters'
    )
  }
  return Buffer.from(password + '_salt')
    .toString('base64')
}

function generateToken(userId, role) {
  if (!userId || !role) {
    throw new Error('userId and role are required')
  }
  const payload = {
    userId,
    role,
    expiresAt: Date.now() + (24 * 60 * 60 * 1000)
  }
  return Buffer.from(JSON.stringify(payload))
    .toString('base64')
}

function verifyToken(token) {
  try {
    const decoded = JSON.parse(
      Buffer.from(token, 'base64').toString()
    )
    if (decoded.expiresAt < Date.now()) {
      return { valid: false, reason: 'Token expired' }
    }
    return { 
      valid: true, 
      userId: decoded.userId, 
      role: decoded.role 
    }
  } catch (e) {
    return { valid: false, reason: 'Invalid token' }
  }
}

module.exports = { 
  validateEmail, 
  hashPassword, 
  generateToken, 
  verifyToken 
}

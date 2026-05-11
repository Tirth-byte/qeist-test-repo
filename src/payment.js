// Payment utility functions

function calculateTotal(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Items must be a non-empty array')
  }
  return items.reduce((sum, item) => {
    if (!item.price || !item.quantity) {
      throw new Error('Each item needs price and quantity')
    }
    return sum + (item.price * item.quantity)
  }, 0)
}

function applyDiscount(total, discountPercent) {
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error('Discount must be between 0 and 100')
  }
  return total - (total * discountPercent / 100)
}

function validateCard(cardNumber) {
  const cleaned = cardNumber.replace(/\s/g, '')
  return cleaned.length === 16 && 
    /^\d+$/.test(cleaned)
}

module.exports = { 
  calculateTotal, 
  applyDiscount, 
  validateCard 
}

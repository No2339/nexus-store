export function getDiscountedPrice(product) {
  return product.price * (1 - (product.discountPercentage || 0) / 100);
}

export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}
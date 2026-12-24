export function getDiscountedPrice(product) {
  const discount = product.discountPercentage || 0;
  return product.price * (1 - discount / 100);
}

export function getSavings(product) {
  return product.price - getDiscountedPrice(product);
}

export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

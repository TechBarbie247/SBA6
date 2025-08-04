/**
 * Calculate the dollar discount amount for a product.
 * @param price - Original price of the product
 * @param discountPercent - Discount percentage
 * @returns Discount amount in dollars
 */
export function calculateDiscount(price: number, discountPercent: number): number {
  return parseFloat(((price * discountPercent) / 100).toFixed(2));
}

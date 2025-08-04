import { Product } from "../models/Product";

/**
 * Calculate the dollar tax amount for a product.
 * Default tax rate is 4.75%, except groceries taxed at 3%.
 * @param product - Product object
 * @returns Tax amount in dollars
 */
export function calculateTax(product: Product): number {
  const taxRate = product.category.toLowerCase() === "groceries" ? 0.03 : 0.0475;
  return parseFloat((product.price * taxRate).toFixed(2));
}

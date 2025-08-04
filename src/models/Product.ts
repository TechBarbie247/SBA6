import { calculateDiscount } from "../utils/discountCalculator";
import { calculateTax } from "../utils/taxCalculator";

export class Product {
  constructor(
    public id: number,
    public title: string,
    public description: string,
    public price: number,
    public discountPercentage: number,
    public rating: number,
    public stock: number,
    public brand: string,
    public category: string,
    public thumbnail: string,
    public images: string[]
  ) {}

  displayDetails(): string {
    return `
${this.title} (${this.brand})
Category: ${this.category}
Price: $${this.price}
Discount: ${this.discountPercentage}%
Rating: ${this.rating}
In Stock: ${this.stock}
Tax: $${this.getTaxAmount()}
Discount Amount: $${this.getDiscountAmount()}
Price after Discount: $${this.getPriceWithDiscount()}
    `;
  }

  getDiscountAmount(): number {
    return calculateDiscount(this.price, this.discountPercentage);
  }

  getTaxAmount(): number {
    return calculateTax(this);
  }

  getPriceWithDiscount(): number {
    return parseFloat((this.price - this.getDiscountAmount()).toFixed(2));
  }
}
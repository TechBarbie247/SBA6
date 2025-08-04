import { Product } from "../models/Product" ;
import { ApiError } from "../utils/errorHandler" ;
import fetch from "node-fetch"; 

export class ProductService {
  private baseUrl = "https://dummyjson.com/products";

  async fetchAllProducts(): Promise<Product[]> {
    try {
      const response = await fetch(this.baseUrl);
      if (!response.ok) {
        throw new ApiError("Failed to fetch products", response.status);
      }

      const data = await response.json();
      return data.products as Product[];
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError("Unexpected error occurred", 500);
    }
  }
}

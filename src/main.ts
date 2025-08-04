import { ProductService } from "./services/apiService";
import { Product } from "./models/Product";

async function main() {
  const productService = new ProductService();

  try {
    const rawProducts = await productService.fetchAllProducts();

    // Convert raw data into Product instances
    const products: Product[] = rawProducts.map(
      (p) =>
        new Product(
          p.id,
          p.title,
          p.description,
          p.price,
          p.discountPercentage,
          p.rating,
          p.stock,
          p.brand,
          p.category,
          p.thumbnail,
          p.images
        )
    );

    // Display top 5 products
    products.slice(0, 5).forEach((product) => {
      console.log(product.displayDetails());
      console.log("Discounted Price: $" + product.getPriceWithDiscount());
    });
  } catch (error) {
    console.error("Error fetching products:", error.message);
  }
}

main();

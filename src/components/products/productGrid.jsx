import "../../styles/product.css";
import { products } from "../../data/product.js";
import ProductCard from "./ProductCard";

function ProductGrid() {
  return (
    <section className="grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}       
    </section>
  );
}

export default ProductGrid;

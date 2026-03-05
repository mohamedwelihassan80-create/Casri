import React from "react";
import ProductCard from "../Components/ProductCard";
import { products } from "../data";

function Shop({ onAdd }) {
  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Shop All Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAdd}
          />
        ))}
      </div>
    </div>
  );
}

export default Shop;

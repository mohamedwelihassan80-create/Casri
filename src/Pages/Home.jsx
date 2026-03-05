import React from "react";
import ProductCard from "../Components/ProductCard";
import InfoSection from "../Components/InfoSection";
import CategorySection from "../Components/CategorySection";
import { products } from "../data";

function Home({ onAdd }) {
  return (
    <>
      {/* HERO */}
      <div className="bg-red-600 text-white py-16 text-center">
        <h1 className="text-3xl font-bold">Welcome to Casri Shopping</h1>
        <p className="mt-2">Millions of products at the best prices</p>
      </div>

      <InfoSection />
      <CategorySection />

      {/* PRODUCTS */}
      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Top Products</h2>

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
    </>
  );
}

export default Home;

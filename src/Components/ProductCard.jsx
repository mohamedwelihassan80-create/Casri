import React from "react";

function ProductCard({ product, onAdd }) {
  return (
    <div className="flex flex-col bg-white border p-4 rounded shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-full h-48 object-contain mb-2" />
      <h2 className="text-lg font-bold">{product.name}</h2>
      <p className="text-gray-600">{product.price} KES</p>
      <button
        onClick={() => onAdd(product)}
        className="mt-2 bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;

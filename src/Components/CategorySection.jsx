import React from "react";
import { Categories } from "../data";

function CategorySection() {
  return (
    <div className="container mx-auto py-10">
      <h2 className="text-xl font-bold mb-6">Shop by Category</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {Categories.map((category, index) => (
          <div
            key={index}
            className="bg-gray-100 p-4 rounded text-center font-medium hover:bg-red-600 hover:text-white cursor-pointer transition"
          >
            {category}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategorySection;

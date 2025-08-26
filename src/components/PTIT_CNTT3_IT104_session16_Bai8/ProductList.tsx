import React from "react";
import { products, Product } from "./product.data";

interface Props {
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<Props> = ({ onAddToCart }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="bg-white shadow rounded-lg p-4 flex flex-col items-center"
        >
          <img src={p.image} alt={p.name} className="h-40 object-contain" />
          <h2 className="font-bold text-lg mt-3 text-center">{p.name}</h2>
          <p className="text-gray-700">{p.price.toLocaleString()} đ</p>
          <p className="text-sm text-gray-500">Còn lại: {p.stock}</p>
          <button
            onClick={() => onAddToCart(p)}
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Thêm vào giỏ hàng
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
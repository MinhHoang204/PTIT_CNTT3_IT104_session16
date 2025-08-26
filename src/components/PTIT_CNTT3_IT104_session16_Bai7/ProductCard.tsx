import React from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface Props {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<Props> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center">
      <img src={product.image} alt={product.name} className="h-40 object-contain" />
      <h2 className="font-bold text-lg mt-3 text-center">{product.name}</h2>
      <p className="text-gray-700">{product.price.toLocaleString()} đ</p>
      <button
        onClick={() => onAddToCart(product)}
        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        🛒 Thêm vào giỏ hàng
      </button>
    </div>
  );
};

export default ProductCard;
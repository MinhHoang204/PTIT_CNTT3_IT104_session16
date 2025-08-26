import React from "react";
import { Product } from "./product.data";

interface CartItem extends Product {
  quantity: number;
}

interface Props {
  cart: CartItem[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
}

const Cart: React.FC<Props> = ({ cart, onIncrease, onDecrease, onRemove }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="absolute top-16 right-6 w-96 bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-lg font-bold mb-4"> Giỏ hàng</h2>
      {cart.length === 0 ? (
        <p>Chưa có sản phẩm nào</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b py-3"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  {item.price.toLocaleString()} đ
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDecrease(item.id)}
                  className="px-2 border"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => onIncrease(item.id)}
                  className="px-2 border"
                >
                  +
                </button>
                <button
                  onClick={() => onRemove(item.id)}
                  className="ml-2 text-red-500"
                >
                </button>
              </div>
            </div>
          ))}
          <p className="mt-4 font-bold text-right">
            Tổng: {total.toLocaleString()} đ
          </p>
        </>
      )}
    </div>
  );
};

export default Cart;

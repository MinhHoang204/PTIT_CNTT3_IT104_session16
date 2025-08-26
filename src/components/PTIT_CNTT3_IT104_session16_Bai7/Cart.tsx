import React from "react";
import CartItem from "./CartItem";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartItemType extends Product {
  quantity: number;
}

interface Props {
  cart: CartItemType[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
}

const Cart: React.FC<Props> = ({ cart, onIncrease, onDecrease, onRemove }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="bg-black text-white w-96 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              {...item}
              onIncrease={() => onIncrease(item.id)}
              onDecrease={() => onDecrease(item.id)}
              onRemove={() => onRemove(item.id)}
            />
          ))}
          <p className="text-right font-bold mt-4">Tổng tiền: {total.toLocaleString()} đ</p>
        </>
      )}
    </div>
  );
};

export default Cart;
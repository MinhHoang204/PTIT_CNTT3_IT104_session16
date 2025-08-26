import React from "react";

interface CartItemProps {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartItem: React.FC<CartItemProps> = ({
  name,
  price,
  image,
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <div className="flex items-center justify-between border-b py-3">
      <div className="flex items-center gap-3">
        <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover" />
        <span className="font-medium">{name}</span>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onDecrease} className="px-2 border">-</button>
        <span>{quantity}</span>
        <button onClick={onIncrease} className="px-2 border">+</button>
        <button onClick={onRemove} className="ml-2 text-red-500">🗑</button>
      </div>
    </div>
  );
};

export default CartItem;
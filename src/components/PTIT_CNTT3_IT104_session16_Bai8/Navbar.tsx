import React from "react";

interface Props {
  cartCount: number;
  onToggleCart: () => void;
}

const Navbar: React.FC<Props> = ({ cartCount, onToggleCart }) => {
  return (
    <div className="bg-orange-500 text-white px-6 py-3 flex justify-between items-center">
      <div className="flex gap-6">
        <span>Trang chủ</span>
        <span>Danh sách sản phẩm</span>
      </div>
      <button onClick={onToggleCart} className="relative">
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  );
};

export default Navbar;
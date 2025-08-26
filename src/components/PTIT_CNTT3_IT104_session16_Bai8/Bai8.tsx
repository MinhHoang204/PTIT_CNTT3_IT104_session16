import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import ProductList from "./ProductList";
import Cart from "./Cart";
import { Product } from "./product.data";

interface CartItem extends Product {
  quantity: number;
}

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      setCart(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === product.id);
      if (exist) {
        if (exist.quantity >= product.stock) {
          alert(" Số lượng sản phẩm trong kho không đủ");
          return prev;
        }
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleIncrease = (id: number) => {
    setCart((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          if (p.quantity >= p.stock) {
            alert(" Số lượng sản phẩm trong kho không đủ");
            return p;
          }
          return { ...p, quantity: p.quantity + 1 };
        }
        return p;
      })
    );
  };

  const handleDecrease = (id: number) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === id && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p
      )
    );
  };

  const handleRemove = (id: number) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="relative">
      <Navbar cartCount={cart.length} onToggleCart={() => setShowCart(!showCart)} />
      <ProductList onAddToCart={handleAddToCart} />
      {showCart && (
        <Cart
          cart={cart}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
        />
      )}
    </div>
  );
}

export default Bai8;
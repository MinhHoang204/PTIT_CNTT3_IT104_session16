import React from "react";
import ProductCard from "./ProductCard";

const products = [
  { 
    id: 1, 
    name: "Điện thoại Samsung Galaxy", 
    price: 20000000, 
    image: "https://cdn.nguyenkimmall.com/images/detailed/711/10048376-dien-thoai-samsung-galaxy-s21-8gb-128gb-tim-1.jpg" 
  },
  { 
    id: 2, 
    name: "Điện thoại Iphone14 Promax", 
    price: 20500000, 
    image: "https://cdn.nguyenkimmall.com/images/product/829/dien-thoai-iphone-14-pro-max-1tb-tim-1.jpg" 
  },
  { 
    id: 3, 
    name: "Điện thoại Samsung Galaxy", 
    price: 21000000, 
    image: "https://www.nguyenkim.com/images/detailed/827/10053348-dien-thoai-samsung-galaxy-a04s-4gb-64gb-den-1.jpg" 
  },
  { 
    id: 4, 
    name: "Điện thoại Iphone11 Promax", 
    price: 21500000, 
    image: "https://cdn.nguyenkimmall.com/images/detailed/668/10046526-dien-thoai-iphone-11-pro-max-256gb-xanh-la-1.jpg" 
  },
];

interface Props {
  onAddToCart: (product: any) => void;
}

const ProductList: React.FC<Props> = ({ onAddToCart }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
};

export default ProductList;
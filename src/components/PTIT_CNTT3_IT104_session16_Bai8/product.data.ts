export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  stock: number; 
}

export const products: Product[] = [
  {
    id: 1,
    name: "Điện thoại Samsung Galaxy S23",
    image: "https://dienmaythiennamhoa.vn/static/images/4.%20hinh%20sp/3.%20Hinh%20SP%202/dien-thoai-samsung-galaxy-s23-ultra-den-1.jpg",
    price: 20000000,
    stock: 5,
  },
  {
    id: 2,
    name: "Điện thoại iPhone 14 Pro Max",
    image: "https://cdn.nguyenkimmall.com/images/product/829/dien-thoai-iphone-14-pro-max-256gb-bac-1.jpg",
    price: 30000000,
    stock: 8,
  },
  {
    id: 3,
    name: "Điện thoại Xiaomi 13",
    image: "https://cdn.tgdd.vn/Products/Images/42/267984/xiaomi-13-thumb-den-600x600.jpg",
    price: 15000000,
    stock: 10,
  },
  {
    id: 4,
    name: "Điện thoại OPPO Reno 10",
    image: "https://img-prd-pim.poorvika.com/product/oppo-reno-10-pro-5g-Glossy-purple-256gb-12gb-ram-front-and-back-view.png",
    price: 12000000,
    stock: 4,
  },
  {
    id: 5,
    name: "Điện thoại iPhone 11 Pro Max",
    image: "https://cdn.nguyenkimmall.com/images/detailed/668/10046526-dien-thoai-iphone-11-pro-max-256gb-xanh-la-1.jpg",
    price: 15000000,
    stock: 6,
  },
  {
    id: 6,
    name: "Điện thoại Samsung Galaxy Z Flip",
    image: "https://cdn.nguyenkimmall.com/images/detailed/885/10055902-dien-thoai-samsung-galaxy-z-flip-5-5g-8gb-256gb-kem-6.jpg",
    price: 25000000,
    stock: 3,
  },
  {
    id: 7,
    name: "Điện thoại Vivo V27",
    image: "https://cdn.tgdd.vn/Products/Images/42/297026/vivo-v27e-tim-thumb-600x600.jpg",
    price: 10000000,
    stock: 12,
  },
  {
    id: 8,
    name: "Điện thoại Realme 12",
    image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/d/i/dien-thoai-realme-12.png",
    price: 9000000,
    stock: 7,
  },
];
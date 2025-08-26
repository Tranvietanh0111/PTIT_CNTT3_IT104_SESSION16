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
    name: "Samsung Galaxy S23",
    image:
      "https://www.apple.com/vn/iphone/home/images/overview/welcome/switch/welcome__n6xy87ib1gyu_xlarge.jpg",
    price: 20000000,
    stock: 5,
  },
  {
    id: 2,
    name: "iPhone 14 Pro Max",
    image:
      "https://www.apple.com/vn/iphone/home/images/overview/welcome/switch/welcome__n6xy87ib1gyu_xlarge.jpg",
    price: 20500000,
    stock: 3,
  },
  {
    id: 3,
    name: "Samsung Galaxy Z Flip",
    image:
      "https://www.apple.com/vn/iphone/home/images/overview/welcome/switch/welcome__n6xy87ib1gyu_xlarge.jpg",
    price: 21000000,
    stock: 2,
  },
  {
    id: 4,
    name: "iPhone 11 Pro Max",
    image:
      "https://www.apple.com/vn/iphone/home/images/overview/welcome/switch/welcome__n6xy87ib1gyu_xlarge.jpg",
    price: 21500000,
    stock: 4,
  },
  {
    id: 5,
    name: "Oppo A9",
    image:
      "https://www.apple.com/vn/iphone/home/images/overview/welcome/switch/welcome__n6xy87ib1gyu_xlarge.jpg",
    price: 22500000,
    stock: 6,
  },
  {
    id: 6,
    name: "Oppo V5",
    image:
      "https://www.apple.com/vn/iphone/home/images/overview/welcome/switch/welcome__n6xy87ib1gyu_xlarge.jpg",
    price: 23000000,
    stock: 1,
  },
];

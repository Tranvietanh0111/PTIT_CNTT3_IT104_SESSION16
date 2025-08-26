import React, { Component } from "react";
import { products } from "./product.data";
import type { Product } from "./product.data";

interface ProductProps {
  onAddToCart: (product: Product) => void;
}

export default class ProductList extends Component<ProductProps> {
  render() {
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          padding: "20px",
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              textAlign: "center",
              width: "22.5%",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{ width: "250px", height: "150px", objectFit: "cover" }}
            />
            <p>{item.name}</p>
            <p>{item.price.toLocaleString()} đ</p>
            <button onClick={() => this.props.onAddToCart(item)}>
              Thêm vào giỏ hàng
            </button>
          </div>
        ))}
      </div>
    );
  }
}
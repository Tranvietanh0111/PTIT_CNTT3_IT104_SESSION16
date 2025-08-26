import React, { Component } from "react";
import type { Product } from "./product.data";

export interface CartItem extends Product {
  quantity: number;
}

interface CartProps {
  cart: CartItem[];
}

export default class Cart extends Component<CartProps> {
  render() {
    const { cart } = this.props;
    const total = cart.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );

    return (
      <div
        style={{
          position: "absolute",
          top: "60px",
          right: "15px",
          width: "350px",
          background: "black",
          color: "white",
          padding: "15px",
        }}
      >
        <h3>Cart</h3>
        <hr />
        {cart.length === 0 ? (
          <p>Chưa có sản phẩm</p>
        ) : (
          <div>
            {cart.map((item) => (
              <p key={item.id}>
                📱 {item.name} | {item.quantity} |{" "}
                {(item.price * item.quantity).toLocaleString()} đ
              </p>
            ))}
          </div>
        )}
        <hr />
        <p>Tổng tiền: {total.toLocaleString()} đ</p>
      </div>
    );
  }
}
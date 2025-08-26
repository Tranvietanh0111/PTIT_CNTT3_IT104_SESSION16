import React, { Component } from "react";

interface HeadProps {
  onToggleCart: () => void;
}

export default class Head extends Component<HeadProps> {
  render() {
    return (
      <div
        style={{
          background: "orange",
          padding: "10px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div>
          <a href="/" style={{ marginRight: "20px", color: "black" }}>
            Trang chủ
          </a>
          <a href="/" style={{ marginRight: "20px", color: "black" }}>
            Danh sách sản phẩm
          </a>
        </div>
        <div>
          <span
            style={{ cursor: "pointer", color: "black" }}
            onClick={this.props.onToggleCart}
          >
            🛒 Giỏ hàng
          </span>
        </div>
      </div>
    );
  }
}

import React, { Component } from "react";
import Head from "./Head";
import ProductList from "./Product";
import Cart from "./Cart";
import type { CartItem } from "./Cart";
import type { Product } from "./product.data";

interface ShopState {
  cart: CartItem[];
  showCart: boolean;
}

export default class Shop extends Component<{}, ShopState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      cart: JSON.parse(localStorage.getItem("cart") || "[]"),
      showCart: false,
    };
  }

  componentDidUpdate(prevProps: {}, prevState: ShopState) {
    if (prevState.cart !== this.state.cart) {
      localStorage.setItem("cart", JSON.stringify(this.state.cart));
    }
  }

  handleAddToCart = (product: Product) => {
    this.setState((state) => {
      const exist = state.cart.find((p) => p.id === product.id);
      if (exist) {
        if (exist.quantity < product.stock) {
          return {
            cart: state.cart.map((p) =>
              p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
            ),
            showCart: state.showCart,
          };
        } else {
          alert("Số lượng sản phẩm trong kho không đủ");
          return state;
        }
      }
      return {
        cart: [...state.cart, { ...product, quantity: 1 }],
        showCart: state.showCart,
      };
    });
  };

  handleToggleCart = () => {
    this.setState({ showCart: !this.state.showCart });
  };

  render() {
    return (
      <div style={{ position: "relative" }}>
        <Head onToggleCart={this.handleToggleCart} />
        <ProductList onAddToCart={this.handleAddToCart} />
        {this.state.showCart && <Cart cart={this.state.cart} />}
      </div>
    );
  }
}

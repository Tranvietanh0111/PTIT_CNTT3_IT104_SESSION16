import React, { Component } from "react";
import Head from "./Head";
import Product from "./Product";
import Cart from "./Cart";

export default class Shop extends Component {
  render() {
    return (
      <div style={{ position: "relative" }}>
        <Head />
        <Product />
        <Cart />
      </div>
    );
  }
}

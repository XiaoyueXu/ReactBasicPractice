import React, { Component } from "react";
import ProductList from "./ProductList";
import Banner from "./Banner";

export class Main extends Component {
  render() {
    return (
      <div>
        Main
        <Banner />
        <ProductList />
      </div>
    );
  }
}

export default Main;

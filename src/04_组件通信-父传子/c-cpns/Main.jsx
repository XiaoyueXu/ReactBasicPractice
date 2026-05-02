import React, { Component } from "react";
import MainBanners from "./MainBanners";
import MainProductList from "./MainProductList";

export class Main extends Component {
  render() {
    const title = "啦啦啦轮播图";
    const banners = ["left", "center", "right"];
    const productList = [
      { name: "商品1" },
      { name: "商品2" },
      { name: "商品3" },
      { name: "商品4" },
      { name: "商品5" },
      { name: "商品6" },
      { name: "商品7" },
    ];
    return (
      <div>
        <MainBanners banners={banners} title={title} />
        <MainBanners />
        <MainProductList productList={productList} />
      </div>
    );
  }
}

export default Main;

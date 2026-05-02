import React, { Component } from "react";
import ThemeContext from "./context/themeContext";

export class HomeComponent extends Component {
  constructor() {
    super();
  }
  render() {
    const { color, fontSize } = this.context;
    console.log("render context: ", color, fontSize);
    return (
      <div style={{ color: color, fontSize: fontSize }}>HomeComponent</div>
    );
  }

  componentDidMount() {
    console.log("componentDidMount context: ", this.context);
  }
}

// TODO: 对于类组件，必须要指定contextType，constructor中的this.context才会有值。
// 并且，一个类组件只能指定一个contextType。
// 如果该类组件需要多个context，可以通过<xxxContext.Consumer></xxxContext.Consumer>包裹。
HomeComponent.contextType = ThemeContext;

export default HomeComponent;

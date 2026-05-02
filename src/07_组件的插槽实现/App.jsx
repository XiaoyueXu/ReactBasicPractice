import React, { Component } from "react";
import NavBar from "./nav-bar";
import NavBar2 from "./nav-bar-2";

export class App extends Component {
  render() {
    return (
      <div>
        {/* 插槽的实现方式一：props.children的方式 */}
        <NavBar>
          <button className="left">按钮</button>
          <h2 className="center">标题</h2>
          <i className="right">斜体字</i>
        </NavBar>

        {/* 插槽的实现方式二：props传参的方式 */}
        <NavBar2
          leftSlot={<button>按钮</button>}
          centerSlot={<h2>标题</h2>}
          rightSlot={<i>斜体字</i>}
        />
      </div>
    );
  }
}

export default App;

import React, { Component } from "react";
import TabControl from "./tab-control";

export class App extends Component {
  constructor() {
    super();

    this.state = {
      titles: ["流行", "新款", "精选"],
      currentIndex: 0,
    };
  }

  getItemType(index) {
    const { titles } = this.state;
    if (titles[index] === "流行") {
      return <button>哈哈哈</button>;
    } else if (titles[index] === "新款") {
      return <span>标题</span>;
    } else {
      return <i>略略略</i>;
    }
  }

  tabClick(index) {
    this.setState({
      currentIndex: index,
    });
  }

  render() {
    const { titles, currentIndex } = this.state;
    return (
      <div>
        <TabControl
          titles={titles}
          tabClick={(index) => this.tabClick(index)}
          // itemType={<button>哈哈哈</button>}
          getItemType={(index) => this.getItemType(index)}
        />
        <h2>{titles[currentIndex]}</h2>
      </div>
    );
  }
}

export default App;

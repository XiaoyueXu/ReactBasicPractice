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
        />
        <h2>{titles[currentIndex]}</h2>
      </div>
    );
  }
}

export default App;

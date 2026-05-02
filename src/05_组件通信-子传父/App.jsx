import React, { Component } from "react";
import AddCounter from "./cpns/AddCounter";
import SubCounter from "./cpns/SubCounter";

export class App extends Component {
  constructor() {
    super();
    this.state = {
      counter: 100,
    };
  }
  addClick(increment) {
    // console.log("父：", increment);
    const { counter } = this.state;
    this.setState({
      counter: counter + increment,
    });
  }

  subClick(decrement) {
    const { counter } = this.state;
    this.setState({
      counter: counter + decrement,
    });
  }

  render() {
    const { counter } = this.state;

    return (
      <div>
        <h2>{counter}</h2>
        <AddCounter addClickOut={(increment) => this.addClick(increment)} />
        <SubCounter subClickOut={(decrement) => this.subClick(decrement)} />
      </div>
    );
  }
}

export default App;

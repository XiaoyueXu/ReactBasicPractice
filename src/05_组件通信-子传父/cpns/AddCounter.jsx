import React, { Component } from "react";

export class AddCounter extends Component {
  addClick(increment) {
    // console.log("子：", increment);
    this.props.addClickOut(increment);
  }
  render() {
    return (
      <div>
        <button onClick={() => this.addClick(1)}>+1</button>
        <button onClick={() => this.addClick(5)}>+5</button>
        <button onClick={() => this.addClick(10)}>+10</button>
      </div>
    );
  }
}

export default AddCounter;

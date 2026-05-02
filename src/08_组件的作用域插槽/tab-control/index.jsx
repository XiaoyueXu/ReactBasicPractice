import React, { Component } from "react";

import "./style.css";

export class TabControl extends Component {
  constructor() {
    super();

    this.state = {
      currentIndex: 0,
    };
  }

  itemClick(index) {
    this.setState({
      currentIndex: index,
    });
    this.props.tabClick(index);
  }

  render() {
    const { titles, itemType, getItemType } = this.props;
    const { currentIndex } = this.state;
    return (
      <div className="title-wrapper">
        {titles.map((item, index) => (
          <div className="title-item" key={item}>
            <span
              className={`${currentIndex === index ? "active" : ""}`}
              onClick={() => this.itemClick(index)}
            >
              {/* {item} */}
              {/* {itemType} */}
              {getItemType(index)}
            </span>
          </div>
        ))}
      </div>
    );
  }
}

export default TabControl;

import PropTypes from "prop-types";
import React, { Component } from "react";

export class MainBanners extends Component {
  constructor(props) {
    super();
    this.props = props;
  }

  static defaultProps = {
    title: "默认标题ES2022，即ES13",
    banners: ["111", "222"],
  };

  render() {
    const { banners, title } = this.props;
    return (
      <div>
        <h2>封装一个轮播图： {title}</h2>
        <ul>
          {banners.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
}

MainBanners.propTypes = {
  title: PropTypes.string.isRequired,
  banners: PropTypes.array,
};

// MainBanners.defaultProps = {
//   // 默认值
//   title: "默认标题",
//   banners: [],
// };

export default MainBanners;

import React, { Component } from "react";
import ThemeContext from "./context/themeContext";
import HomeComponent from "./HomeComponent";

export class App extends Component {
  render() {
    return (
      <ThemeContext.Provider value={{ color: "yellow", foneSize: 20 }}>
        <h2>App</h2>
        <HomeComponent />
      </ThemeContext.Provider>
    );
  }
}

export default App;

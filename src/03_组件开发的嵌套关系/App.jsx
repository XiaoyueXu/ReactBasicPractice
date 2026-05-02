import React, { Component } from "react";
import Header from "./c-cpns/header/Header";
import Main from "./c-cpns/main/Main";
import Footer from "./c-cpns/footer/Footer";

export class App extends Component {
  render() {
    return (
      <div>
        <Header />
        <Main />
        <Footer />
      </div>
    );
  }
}

export default App;

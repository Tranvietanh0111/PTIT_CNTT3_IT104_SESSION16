import React, { Component } from "react";

type Login = {
  isLoggedln: boolean;
};

export default class LoginStatus extends Component<{}, Login> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedln: false,
    };
  }
  toggleLogin = () => {
    if (this.state.isLoggedln) {
      this.setState({
        isLoggedln: false,
      });
    } else {
      this.setState({
        isLoggedln: true,
      });
    }
  };
  render() {
    return (
      <div>
        <h3>
          {this.state.isLoggedln ? "Xin chào User" : "Vui lòng đăng nhập"}
          <br />
          <button onClick={this.toggleLogin}>
            {" "}
            {this.state.isLoggedln ? "Đăng xuất" : "Đăng nhập"}{" "}
          </button>
        </h3>
      </div>
    );
  }
}

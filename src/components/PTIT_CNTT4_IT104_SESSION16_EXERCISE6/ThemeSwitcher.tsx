import React, { Component } from "react";

type State = {
  isDarkMode: boolean;
};

export default class ThemeSwitcher extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  toggleTheme = () => {
    this.setState({
      isDarkMode: !this.state.isDarkMode,
    });
  };

  render() {
    const { isDarkMode } = this.state;

    return (
      <div
        style={{
          backgroundColor: isDarkMode ? "black" : "white",
          color: isDarkMode ? "white" : "black",
          padding: "20px",
        }}
      >
        <p>{isDarkMode ? "Chế độ Tối đang bật" : "Chế độ Sáng đang bật"}</p>
        <button onClick={this.toggleTheme}>Chuyển theme</button>
      </div>
    );
  }
}

import React, { Component } from "react";

interface State {
  isDarkMode: boolean;
}

export default class ThemeSwitcher extends Component<{}, State> {
  state: State = {
    isDarkMode: false,
  };

  toggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };

  render() {
    const { isDarkMode } = this.state;

    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDarkMode ? "bg-gray-900 text-white" : "bg-white text-black"
        }`}
      >
        <div className="p-8 rounded-xl shadow-lg text-center">
          <h1 className="text-2xl font-bold mb-6 flex items-center justify-center gap-2">
            {isDarkMode ? " Chế độ Tối đang bật" : " Chế độ Sáng đang bật"}
          </h1>

          <button
            onClick={this.toggleTheme}
            className={`px-4 py-2 rounded-md transition ${
              isDarkMode
                ? "bg-transparent border border-white text-white hover:bg-white hover:text-black"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            Chuyển theme
          </button>
        </div>
      </div>
    );
  }
}
import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import { Provider } from "react-redux";
import store from "./redux/store";

import "antd/dist/reset.css"; // Ant Design reset
import "./styles/global.css"; // Your global styles
import "./styles/layout.css"; // Shared layout styles

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById("root")
);
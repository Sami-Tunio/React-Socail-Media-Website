import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Provider } from 'react-redux';
import { store } from './redux/store';  
import Routering from "./router/Routering";


ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
   <Routering/>
  </Provider>,
);

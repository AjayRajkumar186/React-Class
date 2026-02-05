import React from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import ReduxCounter from "./ReduxCounter";
import ThemeRedux from "./ThemeRedux";
import SearchRedux from "./SearchRedux";

const StoreRedux = () => {
  // Counter reducer
  const initialCount = { count: 0 };

  const counterReducer = (state = initialCount, action) => {
    /*  switch (action.type) {
       case "INCREMENT":
         return { count: state.count + 1 };
       case "DECREMENT":
         return { count: state.count - 1 };
       default:
         return state;
     } */

    if (action.type === "INCREMENT") {
      return {
        count: state.count + 1
      }
    } else if (action.type === "DECREMENT") {
      return {
        count: state.count - 1
      }
    } else {
      return state
    }
  };

  // Theme reducer
  const initialTheme = { darkMode: false };

  const themeReducer = (state = initialTheme, action) => {
    if (action.type === "TOGGLE_THEME") {
      return { darkMode: !state.darkMode };
    }
    return state;
  };


  // Search reducer
  const initialSearch = {query: ""};

  const searchReducer = (state = initialSearch, action) => {
    if (action.type === "SET_SEARCH") {
      return {
        query: action.payload,
      };
    }
    return state;
  };


  // ✅ CREATE STORE (this was missing)
  const store = configureStore({
    reducer: {
      counter: counterReducer,
      theme: themeReducer,
      search: searchReducer,
    },
  });

  return (
    <Provider store={store}>
      <ReduxCounter />
      <ThemeRedux />
      <SearchRedux /> 
    </Provider>
  );
};

export default StoreRedux;

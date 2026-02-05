import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

const ThemeRedux = () => {

  const theme = useSelector((state => state.theme.darkMode));
  const dispatch = useDispatch();

console.log(theme);

  return (
    <div style={{backgroundColor: theme=== false ? "white":"black"}}> 

      <h1>Theme Change</h1>
      <h2 style={{color: theme === false ? " black" : "white"}}>Theme: {theme ? "dark" : "light"}</h2>

      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>Change Theme</button>
    </div>
  )
}

export default ThemeRedux
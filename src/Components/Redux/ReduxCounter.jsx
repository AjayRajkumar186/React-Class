import React from 'react'
import { useSelector, useDispatch } from 'react-redux'

const ReduxCounter = () => {
 const count = useSelector((state)=>state.counter.count);
 const theme = useSelector((state)=>state.theme.darkMode);
  const dispatch = useDispatch();
  
console.log(count);

  return (
    <div className='flex' style={{backgroundColor: theme=== false ? "white":"black"}}>

      <h1>Redux</h1>

      <h2 style={{color: theme === false ? " black" : "white"}}>count: {count}</h2>

      <button onClick={()=>dispatch({type:"INCREMENT"})}>+</button>
      <button onClick={()=>dispatch({type:"DECREMENT"})}>-</button>
      
    </div>
  )
}

export default ReduxCounter
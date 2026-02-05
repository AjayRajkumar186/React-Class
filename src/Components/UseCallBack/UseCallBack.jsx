import React, { useCallback, useState } from 'react'

const Button = React.memo(({ onClick }) => {
  return (
    <button onClick={onClick}>Increament</button>
  )
})
const UseCallBack = () => {

  const [count, setCount] = useState(0);

  const increament = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);

  return (
    <div>
      <h2>UseCallBack</h2>
      <h3>Count: {count}</h3>
      <Button onClick={increament} />
    </div>
  )
}

export default UseCallBack
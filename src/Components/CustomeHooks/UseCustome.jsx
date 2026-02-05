import React, { useState } from 'react'

function UseCustome(initialValue = 0) {
  const [count, setCount] = useState(initialValue)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(initialValue)

  return { count, setCount, increment, decrement, reset }
}

export default UseCustome
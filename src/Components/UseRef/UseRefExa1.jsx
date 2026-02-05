import React, { useRef } from 'react'

const UseRefExa1 = () => {

  const boxRef = useRef(null);

  const changeStyle = () => {
    boxRef.current.style.backgroundColor = 'red'
    boxRef.current.style.borderRadius = '20px'
  }
  return (
    <>
      <div ref={boxRef}
        style={{ width:200, height: 100, background: 'lightgray' }} />

      <button onClick={changeStyle}>Change Style </button>

    </>
  )
}

export default UseRefExa1
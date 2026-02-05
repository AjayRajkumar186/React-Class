import React, { useState } from 'react'
import { Button } from 'antd'


const ListExample = () => {

  const [loggedin, setLoggedin] = useState("false")
  const [counter, setCounter] = useState(0);

  function increament() {
    setCounter(counter + 1);
  }

  return (
    <>
      <Button onClick={() => setLoggedin(!loggedin)}>
        {loggedin ? "login" : "logout"}
      </Button>

      {
        loggedin ? (
          <p style={{ color: "red" }}>Please Login</p>
        ) : (
          <p style={{ color: "green" }}>Welcome</p>
        )
      }

      {!loggedin && (
          <div>
            <Button onClick={increament}>Click Me</Button>
            <p>{counter}</p>
          </div> ) }
    </>
  )
}

export default ListExample
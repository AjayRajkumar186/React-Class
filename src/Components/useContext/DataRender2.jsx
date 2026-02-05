import React, { useContext } from 'react'
import CreateContext from './CreateContext'

const DataRender2 = () => {

  const { user, setUser, color, setColor } = useContext(CreateContext)
  return (

    <div>
      <button onClick={() => setUser(user === 'Ajay' ? 'Karen' : 'Ajay')}>Change User</button>
      <button onClick={() => setColor(color === 'white' ? 'red' : 'white')}>Change Color</button>
    </div>
  )
}

export default DataRender2
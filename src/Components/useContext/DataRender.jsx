import React, { useContext, useEffect } from 'react'
import CreateContext from './CreateContext'

const DataRender = () => {
  const { user, color } = useContext(CreateContext)

  useEffect(() => {
    document.body.style.backgroundColor = color
  }, [color])

  return (
    <div style={{ margin: '20px', fontSize: '28px', color: color }}>
      <h4 style={{color:'black'}}>Hello: {user}</h4>
    </div>
  )
}

export default DataRender

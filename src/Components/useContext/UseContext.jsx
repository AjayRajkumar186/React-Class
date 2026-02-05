import React, { useState } from 'react';
import CreateContext from './CreateContext';
import DataRender from './DataRender';
import DataRender2 from './DataRender2';

const UseContext = () => {
  const [user, setUser] = useState("Ajay");
  const [color, setColor] = useState("white");

  return (
    <CreateContext.Provider value={{ user, setUser, color, setColor }}>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: color,
          padding: "20px",
        }}
      >
        <DataRender />
        <DataRender2 />
      </div>
    </CreateContext.Provider>
  );
};


export default UseContext;

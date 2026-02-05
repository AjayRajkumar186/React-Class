import React, { useState } from 'react'

const StateExample1 = () => {

  const [counter, setCounter] = useState(0);

  const [text, setText] = useState("");

  const [data, setData] = useState([
    {
      empid: "Emp001",
      age: 22,
      location: "Chennai",
      Role: "Software Engineer",
      blood_group: "b+",
      image: "https://i.pravatar.cc/150?img=5",
      id: 0
    },
    {
      empid: "Emp002",
      age: 25,
      location: "Coimbatore",
      Role: "Software Designer",
      blood_group: "o+",
      image: "https://i.pravatar.cc/150?img=8",
      id: 1
    },
    {
      empid: "Emp003",
      age: 28,
      location: "Madurai",
      Role: "Frontend-developer",
      blood_group: "b+",
      image: "https://i.pravatar.cc/150?img=12",
      id: 2
    },
    {
      empid: "Emp004",
      age: 24,
      location: "Trichy",
      Role: "Backend developer",
      blood_group: "a+",
      image: "https://i.pravatar.cc/150?img=3",
      id: 3
    },
    {
      empid: "Emp005",
      age: 30,
      location: "Salem",
      Role: "Software Engineer",
      blood_group: "b+",
      image: "https://i.pravatar.cc/150?img=18",
      id: 4
    },
  ]);

  const [index, setIndex] = useState(0);

  function increament() {
    setCounter(counter + 1);
  }

  function decreament() {
    setCounter(counter - 1);
  }



  function nextEmployee() {
    setIndex((prev) => prev + 1);
  };

  function prevEmployee() {
    setIndex((prev) => prev - 1);
  }



  return (
    <div>
      <h1 style={{ textAlign: 'center', justifyContent: 'center', marginTop: '3rem', columnGap: '20px' }} >Counter</h1>
      <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center', marginTop: '3rem', columnGap: '20px' }}>
        <button onClick={decreament}>prev</button>
        <p>{counter}</p>
        <button onClick={increament}>next</button>
        <div>
          <button onClick={() => setCounter(0)}>
            Reset
          </button>
        </div>
      </div>

      <div style={{ textAlign: 'center', justifyContent: 'center', marginTop: '3rem', columnGap: '20px' }} >
        <h1>Changing Texts</h1><br />
        <div>
          <h1>{text}</h1>
          <button onClick={() => setText("Welcome to Axess Tech")} style={{ marginRight: '25px' }} disabled={text === "Welcome to Axess Tech"}>
            Change Text
          </button>

          <button onClick={() => setText("")} disabled={text === ""}>
            Remove Text
          </button>
        </div>


      </div>

      <div >
        <h1 style={{ textAlign: 'center', justifyContent: 'center', marginTop: '3rem', }}>Employee</h1>
        {data.map((emp, id) => id === index ?
          <div key={id} style={{
            backgroundColor: 'black', color: 'white', textAlign: 'center', justifyContent: 'center', display: 'block', width: '300px', margin: '20px auto', padding: '10px', lineHeight: '30px'
          }}>
            <h1>{emp.empid}</h1>
            <h2>{emp.Role}</h2>
            <h3>{emp.location}</h3>
            <img src={emp.image} alt={emp.empid} />
            <br /><br />
            <button onClick={prevEmployee} disabled={!emp.id} style={{ marginRight: '20px' }}>prev Employee</button>
            <button onClick={nextEmployee} disabled={emp.id === 4}>Next Employee</button>
          </div>
          : null
        )}


      </div>



    </div>
  )
}

export default StateExample1
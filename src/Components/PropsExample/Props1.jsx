import React from 'react'
import Card from './Card.jsx'
function Props1() {

   const profiles = [

    {

      empid: 'Emp001',

      age: 22,

      location: "Chennai",

      Role: 'Software Engineer',

      blood_group: 'b+',

      image: "https://i.pravatar.cc/150?img=5"

    },

    {

      empid: 'Emp002',

      age: 25,

      location: "Coimbatore",

      Role: 'Software Designer',

      blood_group: 'o +',

      image: "https://i.pravatar.cc/150?img=8"

    },

    {

      empid: 'Emp003',

      age: 28,

      location: "Madurai",

      Role: 'Frontend developer',

      blood_group: 'b +',

      image: "https://i.pravatar.cc/150?img=12"

    },

    {

      empid: 'Emp004',

      age: 24,

      location: "Trichy",

      Role: 'Backend developer',

      blood_group: "a + ",

      image: "https://i.pravatar.cc/150?img=3"

    },

    {

      empid: 'Emp005',

      age: 30,

      location: "Salem",

      Role: 'Software Engineer',

      blood_group: 'b +',

      image: "https://i.pravatar.cc/150?img=18"

    }

  ];

  return (
    <div>
       {profiles.map((Datas, index) =>  (
        <Card key={index} profile={{id:Datas.empid,role:Datas.Role,loc:Datas.location,img:Datas.image}} />
      ))}

     {/* {profiles.map((Datas, index) => (
        <Card key={index} profile={Datas} />
      ))} */}
      <Card profile={profiles[0]} />
    </div>
  )
}

export default Props1
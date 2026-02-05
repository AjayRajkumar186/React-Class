import React, { useEffect, useState } from 'react'
import { Select } from 'antd';

const {Option} =Select;

const UseEffect = () => {

  const [country, setCountry] = useState("All");
  const [userData, setUserData] = useState([])

const apiData = [
  {id: 1, name:"Ajay", country:"India"},
  {id: 2, name:"Suriya", country:"West Indians"},
  {id: 3, name:"Karan", country:"Quatar"}
]

  useEffect (()=>{
    if(country==='All') {
      setUserData(apiData)
    } else{
      const filterData = apiData.filter(
        (user)=>user.country===country)
      setUserData(filterData)
    }
  },[country])


  return (
    <div>
       <Select
       style={{width:"200px"}}
       value={country}
      onChange={(val)=>setCountry(val)}
       >
        <Option value="All">All</Option>
        <Option value="India">India</Option>
        <Option value="West Indians">West Indians</Option>
        <Option value="Quatar">Quatar</Option>

       </Select>

       {userData.map((d)=>(
        <p key={d.id} >{d.name} - {d.country} </p>
       )
      )}
      
    </div>
  )
}

export default UseEffect
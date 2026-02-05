import React from 'react'

function DisplayData({ data }) {

  console.log(data);
  
  return (
    <div>
      <p> <strong>User Name:</strong> {data.fullName}</p>
      <p>Phone: {data.phoneNumber}</p>
      <p>Email: {data.email}</p>
      <p>Password: {data.password}</p>
      <p>Gender: {data.gender}</p>
      <p>Country: {data.country}</p>
      <p>Address: {data.address}</p>
    </div>

    /* <div>
            <DisplayData data={formData} />
          </div> */
  )
}

export default DisplayData
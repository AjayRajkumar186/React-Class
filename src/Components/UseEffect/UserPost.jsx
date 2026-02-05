import { Card, Table } from 'antd'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './common.css'

const UserPost = () => {

  const [userData, setuserData] = useState([])

  useEffect(() => {
    const apifetch = async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users`)
        const data = await response.json();
        setuserData(data)
      } catch (err) {
        console.log(err);
      }
    }
    apifetch()
  }, [])

  const column = [
    {
      title: "User Name",
      dataIndex: "username",
      key: "username"
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name"
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email"
    },
    ,
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone"
    },
    {
      title: "Address",
      render: (record) => `${record.address.city}, ${record.address.street} - ${record.address.zipcode}`,
      key: "address.city"
    },
    {
      title: "Company",
      render: (record) => `${record.company.name}, ${record.company.catchPhrase}`,
      key: "company"
    }

  ]

  return (
    <div className='user-container'>
      <Card className='user-card'>
        <Table
          columns={column}
          dataSource={userData}
          rowKey="id"
        />
      </Card>
    </div>
  )
}

export default UserPost
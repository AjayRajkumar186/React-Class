import React from 'react'
import {useNavigate} from 'react-router-dom'
import { Button } from 'antd';

const Dashboard = () => {

  const navigate = useNavigate();

  const handleLogut = () => {
    localStorage.removeItem('isLogin');
    navigate('/login');
  }
  
  return (
    <>
    <h2>Dashboard</h2>
    <Button onClick={handleLogut}>Logout</Button>
    </> 
  )
}
export default Dashboard
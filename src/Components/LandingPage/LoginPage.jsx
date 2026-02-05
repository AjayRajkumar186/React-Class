import React from 'react'
import { Button } from 'antd'
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {

  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem('isLogin', true);
    navigate('/dashboard');
  }
  return (
    <div>
      <h2>Login Page</h2>
      <Button type="primary" onClick={handleLogin}>Login</Button>
    </div>
  )
}

export default LoginPage
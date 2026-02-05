import React from 'react'
import Auth from './Auth'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
  if(!Auth()){
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute
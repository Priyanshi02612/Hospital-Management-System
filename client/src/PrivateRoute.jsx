import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router';
import { AuthContext } from './context/AuthContext';

const PrivateRoute = () => {
  const { userId, token } = useContext(AuthContext);

  if (userId && token) {
    return <Outlet />;
  }

  return <Navigate to={'/login'} />;
};

export default PrivateRoute;

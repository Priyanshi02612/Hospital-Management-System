import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router';
import { AuthContext } from './context/AuthContext';
import { DoctorProvider } from './context/DoctorContext';

const PrivateRoute = () => {
  const { userId, token } = useContext(AuthContext);

  if (userId && token) {
    return (
      <DoctorProvider>
        <Outlet />;
      </DoctorProvider>
    );
  }

  return <Navigate to={'/login'} />;
};

export default PrivateRoute;

import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router';
import { ReminderContext } from './context/ReminderContext';

const PrivateRoute = () => {
  const { userId } = useContext(ReminderContext);

  return userId ? <Outlet /> : <Navigate to={'/login'} />;
};

export default PrivateRoute;

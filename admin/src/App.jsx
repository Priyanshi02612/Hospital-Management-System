import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components';
import {
  AddNewAdmin,
  AddNewDoctor,
  Dashboard,
  Doctors,
  Login,
  Messages,
} from './page';
import AuthProvider from './context/AuthContext';
import PrivateRoute from './PrivateRoute';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PrivateRoute />}>
            <Route element={<AppLayout />}>
              <Route index element={<Dashboard />} />
              <Route path='/doctor/new' element={<AddNewDoctor />} />
              <Route path='/admin/new' element={<AddNewAdmin />} />
              <Route path='/messages' element={<Messages />} />
              <Route path='/doctors' element={<Doctors />} />
            </Route>
          </Route>
          <Route path='/login' element={<Login />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;

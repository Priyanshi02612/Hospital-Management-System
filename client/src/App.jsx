import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  AboutUs,
  Appointment,
  FeaturedDoctors,
  Home,
  Login,
  MyAccount,
  Register,
} from './pages';
import AuthProvider from './context/AuthContext';
import { AppLayout } from './components';
import UserProvider from './context/UserContext';

const App = () => {
  return (
    <AuthProvider>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path='/' element={<Home />} />
              <Route path='/appointment' element={<Appointment />} />
              <Route path='/about' element={<AboutUs />} />
              <Route path='/my-account' element={<MyAccount />} />
              <Route path='/featured-doctors' element={<FeaturedDoctors />} />
            </Route>
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </AuthProvider>
  );
};

export default App;

import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AboutUs, Appointment, Home, Login, Register } from './pages';
import AuthProvider from './context/AuthContext';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/apointment' element={<Appointment />} />
          <Route path='/about' element={<AboutUs />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;

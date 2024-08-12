import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  AboutUs,
  Appointment,
  BookingPage,
  BookingSuccessPage,
  FeaturedDoctors,
  Home,
  Login,
  MyAccount,
  Register,
} from './pages';
import AuthProvider from './context/AuthContext';
import { AppLayout } from './components';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path='/' element={<Home />} />
            <Route path='/appointment' element={<Appointment />} />
            <Route path='/about' element={<AboutUs />} />
            <Route path='/my-account' element={<MyAccount />} />
            <Route path='/doctors' element={<FeaturedDoctors />} />
            <Route path='/doctor/:id' element={<BookingPage />} />
            <Route path='/booking' element={<BookingSuccessPage />} />
          </Route>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;

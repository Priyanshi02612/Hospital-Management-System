import React from 'react';
import Navbar from '../Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer';
import { Box } from '@chakra-ui/react';
import UserProvider from '../../context/UserContext';
import AppointmentProvider from '../../context/AppointmentContext';

const AppLayout = () => {
  return (
    <Box position='relative'>
      <Navbar />

      <UserProvider>
        <AppointmentProvider>
          <Outlet />
        </AppointmentProvider>
      </UserProvider>
      <Footer />
    </Box>
  );
};

export default AppLayout;

import React from 'react';
import Navbar from '../Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer';
import { Box } from '@chakra-ui/react';
import DoctorProvider from '../../context/DoctorContext';
import AppointmentProvider from '../../context/AppointmentContext';

const AppLayout = () => {
  return (
    <Box position='relative'>
      <Navbar />

      <DoctorProvider>
        <AppointmentProvider>
          <Outlet />
        </AppointmentProvider>
      </DoctorProvider>
      <Footer />
    </Box>
  );
};

export default AppLayout;

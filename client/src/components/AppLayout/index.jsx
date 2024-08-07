import React from 'react';
import Navbar from '../Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer';
import { Box } from '@chakra-ui/react';
import UserProvider from '../../context/UserContext';

const AppLayout = () => {
  return (
    <Box position='relative'>
      <Navbar />

      <UserProvider>
        <Outlet />
      </UserProvider>
      <Footer />
    </Box>
  );
};

export default AppLayout;

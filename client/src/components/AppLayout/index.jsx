import React from 'react';
import Navbar from '../Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer';
import { Box } from '@chakra-ui/react';

const AppLayout = () => {
  return (
    <Box position='relative'>
      <Navbar />
      <Outlet />
      <Footer />
    </Box>
  );
};

export default AppLayout;

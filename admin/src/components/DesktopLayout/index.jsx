import React from 'react';
import Sidebar from '../Sidebar';
import { Outlet } from 'react-router';
import { Box, Flex } from '@chakra-ui/react';

const DesktopLayout = () => {
  return (
    <Flex backgroundColor='#4b3cd5' h='100vh'>
      <Sidebar />

      <Box
        flex='1'
        backgroundColor='#e5e5e5'
        borderRadius='45px 0 0 45px'
      >
        <Outlet />
      </Box>
    </Flex>
  );
};

export default DesktopLayout;

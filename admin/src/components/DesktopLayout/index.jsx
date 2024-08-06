import React from 'react';
import Sidebar from '../Sidebar';
import { Outlet } from 'react-router';
import { Box, Flex } from '@chakra-ui/react';

const DesktopLayout = () => {
  return (
    <Flex backgroundColor='#205ca6' h='100vh' w='100vw'>
      <Box
        w='100px'
        h='100%'
        color='white'
        bg='transparent'
        p='12px'
      >
        <Sidebar />
      </Box>

      <Box
        flex='1'
        backgroundColor='#e5e5e5'
        borderRadius={{ base: '0', xl: '45px 0 0 45px' }}
        w='fit-content'
      >
        <Outlet />
      </Box>
    </Flex>
  );
};

export default DesktopLayout;

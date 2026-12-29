import React from 'react';
import Sidebar from '../Sidebar';
import { Outlet } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';

const DesktopLayout = () => {
  return (
    <Flex bg="darkSlate.900" h="100vh" w="100vw" overflow="hidden">
      <Box w={{ base: '0px', xl: '80px' }} h="100%" bg="transparent">
        <Sidebar />
      </Box>

      <Box
        flex="1"
        bg="darkSlate.100"
        borderRadius={{ base: '0', xl: '32px 0 0 32px' }}
        h="100%"
        overflowY="auto"
        boxShadow="-10px 0 30px rgba(0, 0, 0, 0.2)"
      >
        <Outlet />
      </Box>
    </Flex>
  );
};

export default DesktopLayout;

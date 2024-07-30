import React from 'react';
import Sidebar from '../Sidebar';
import { Outlet } from 'react-router';
import { Flex } from '@chakra-ui/react';

const DesktopLayout = () => {
  return (
    <Flex>
      <Sidebar />

      <Outlet />
    </Flex>
  );
};

export default DesktopLayout;

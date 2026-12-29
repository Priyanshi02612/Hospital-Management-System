import { Box } from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';
import TopBar from '../TopBar';
import Navbar from '../Navbar';
import Footer from '../Footer';
import SmoothScroll from '../SmoothScroll';

const AppLayout = () => {
  return (
    <SmoothScroll>
      <Box minH="100vh" display="flex" flexDirection="column" bg="#F5F8FC">
        <Box
          as="header"
          position="sticky"
          top="0"
          zIndex="1000"
          w="100%"
          boxShadow="0 2px 10px rgba(16, 43, 80, 0.06)"
        >
          <TopBar />
          <Navbar />
        </Box>
        <Box as="main" flex="1">
          <Outlet />
        </Box>
        <Footer />
      </Box>
    </SmoothScroll>
  );
};

export default AppLayout;

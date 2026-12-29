import React from 'react';
import {
  Box,
  Button,
  Container,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  useDisclosure,
} from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';
import { LuPanelLeft } from 'react-icons/lu';
import { PatientSidebar, SEOHead } from '../../components';

const DashboardLayout = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box py={{ base: '20px', md: '36px' }} bg="#F5F8FC" minH="calc(100vh - 180px)">
      <SEOHead title="Patient Dashboard" noindex />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <Box display={{ base: 'block', lg: 'none' }} mb="16px">
          <Button
            variant="glass"
            size="sm"
            leftIcon={<LuPanelLeft />}
            onClick={onOpen}
          >
            Dashboard Menu
          </Button>
        </Box>

        <Flex gap="24px" align="flex-start">
          <Box w="270px" flexShrink={0} display={{ base: 'none', lg: 'block' }} position="sticky" top="124px">
            <PatientSidebar />
          </Box>

          <Box flex="1" minW="0" w="100%">
            <Outlet />
          </Box>
        </Flex>
      </Container>

      <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="xs">
        <DrawerOverlay bg="rgba(16, 43, 80, 0.45)" />
        <DrawerContent>
          <DrawerCloseButton mt="8px" />
          <DrawerBody p="20px 14px" mt="20px">
            <PatientSidebar onNavigate={onClose} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default DashboardLayout;

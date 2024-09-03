import React, { useContext, useEffect, useState } from 'react';
import {
  Button,
  Flex,
  HStack,
  Image,
  Text,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  Icon,
  DrawerBody,
  VStack,
  Box,
} from '@chakra-ui/react';
import logo from '../../assets/logo.png';
import { useLocation, useNavigate } from 'react-router';
import { TfiMenu } from 'react-icons/tfi';
import { AuthContext } from '../../context/AuthContext';
import { FaUserLarge } from 'react-icons/fa6';

const navItems = [
  {
    name: 'Home',
    path: '/',
  },
  {
    name: 'Appointment',
    path: '/appointment',
  },
  {
    name: 'Doctors',
    path: '/doctors',
  },
  {
    name: 'About Us',
    path: '/about',
  },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { userId, handleLogoutUser, user } = useContext(AuthContext);

  let defaultTab = '/home';
  if (location.pathname.includes('about')) {
    defaultTab = 'About Us';
  } else if (location.pathname.includes('doctors')) {
    defaultTab = 'Doctors';
  } else if (location.pathname.includes('appointment')) {
    defaultTab = 'Appointment';
  } else if (location.pathname === '/') {
    defaultTab = 'Home';
  }
  const [activePage, setActivePage] = useState(defaultTab);

  useEffect(() => {
    if (location.pathname.includes('about')) {
      return setActivePage('About Us');
    }

    if (location.pathname.includes('doctors')) {
      return setActivePage('Doctors');
    }

    if (location.pathname.includes('appointment')) {
      return setActivePage('Appointment');
    }

    if (location.pathname === '/') {
      return setActivePage('Home');
    }

    return setActivePage('/home');
  }, [location]);

  const handleTabChange = (tab, name) => {
    navigate(tab);
    setActivePage(name);
    localStorage.removeItem('department');
    localStorage.removeItem('gender');
  };

  return (
    <Flex
      bg='#cccccc'
      alignItems='center'
      justifyContent='space-between'
      p={{ base: '8px 32px', md: '16px 40px', xl: '16px 100px' }}
      position='sticky'
      top='0'
      zIndex='1'
    >
      <Image
        src={logo}
        w='90px'
        cursor='pointer'
        onClick={() => navigate('/')}
      />

      <HStack
        spacing={{ base: '6', xl: '12' }}
        display={{ base: 'none', lg: 'flex' }}
      >
        {navItems.map((item, index) => (
          <Text
            key={index}
            py='8px'
            borderBottom='2px solid'
            borderColor={activePage === item.name ? '#a09e9e' : 'transparent'}
            fontSize='24px'
            fontWeight='900'
            whiteSpace='nowrap'
            color={activePage === item.name ? '#363636' : 'black'}
            cursor='pointer'
            onClick={() => handleTabChange(item.path, item.name)}
          >
            {item.name}
          </Text>
        ))}
      </HStack>

      <Icon
        as={TfiMenu}
        w='32px'
        h='32px'
        display={{ base: 'block', lg: 'none' }}
        cursor='pointer'
        onClick={onOpen}
      />

      {userId ? (
        <Box
          display={{ base: 'none', lg: 'flex' }}
          gap='12px'
          alignItems='center'
        >
          <Icon
            as={FaUserLarge}
            w='32px'
            h='32px'
            cursor='pointer'
            onClick={() => navigate('/my-account')}
          />

          <Text fontSize='24px' fontWeight='700'>
            {user?.firstname}
          </Text>
        </Box>
      ) : (
        <Button
          display={{ base: 'none', lg: 'flex' }}
          borderRadius='20px'
          border='none'
          fontWeight='bold'
          fontSize='20px'
          letterSpacing='2px'
          bg='#282828'
          color='white'
          _hover={{
            bg: 'black',
          }}
          onClick={() => navigate('/login')}
        >
          Login
        </Button>
      )}

      <Drawer isOpen={isOpen} placement='left' onClose={onClose} size='xs'>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />

          <DrawerBody>
            <Flex
              mt='100px'
              flexDir='column'
              alignItems='center'
              justifyContent='space-between'
              h='80%'
            >
              <VStack spacing='4'>
                {navItems.map((item) => (
                  <Text
                    key={item.name}
                    fontSize='20px'
                    cursor='pointer'
                    fontWeight='900'
                    onClick={() => {
                      navigate(item.path);
                      onClose();
                      localStorage.removeItem('department');
                      localStorage.removeItem('gender');
                      localStorage.removeItem('appointmentData');
                      localStorage.removeItem('appointmentId');
                    }}
                  >
                    {item.name}
                  </Text>
                ))}

                {userId && (
                  <Text
                    fontSize='20px'
                    fontWeight='900'
                    cursor='pointer'
                    onClick={() => {
                      navigate('/my-account');
                      onClose();
                      localStorage.removeItem('department');
                      localStorage.removeItem('gender');
                      localStorage.removeItem('appointmentData');
                      localStorage.removeItem('appointmentId');
                    }}
                  >
                    My Account
                  </Text>
                )}
              </VStack>

              {userId ? (
                <Button
                  borderRadius='20px'
                  border='none'
                  fontWeight='bold'
                  fontSize='20px'
                  letterSpacing='2px'
                  bg='#282828'
                  color='white'
                  _hover={{
                    bg: 'black',
                  }}
                  onClick={handleLogoutUser}
                >
                  Log out
                </Button>
              ) : (
                <Button
                  borderRadius='20px'
                  border='none'
                  fontWeight='bold'
                  fontSize='20px'
                  letterSpacing='2px'
                  bg='#282828'
                  color='white'
                  _hover={{
                    bg: 'black',
                  }}
                  onClick={() => navigate('/login')}
                >
                  Login
                </Button>
              )}
            </Flex>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Flex>
  );
};

export default Navbar;

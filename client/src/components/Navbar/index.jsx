import React, { useState } from 'react';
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
} from '@chakra-ui/react';
import logo from '../../assets/logo.png';
import { useNavigate } from 'react-router';
import { TfiMenu } from 'react-icons/tfi';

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
    name: 'About Us',
    path: '/about',
  },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [activePage, setActivePage] = useState('Home');

  return (
    <Flex
      bg='#cccccc'
      alignItems='center'
      justifyContent='space-between'
      p={{ base: '8px 32px', md: '16px 100px' }}
      position='sticky'
      top='0'
      zIndex='1'
    >
      <Image
        src={logo}
        w='180px'
        cursor='pointer'
        onClick={() => navigate('/')}
      />

      <HStack spacing='12' display={{ base: 'none', lg: 'flex' }}>
        {navItems.map((item, index) => (
          <Text
            key={index}
            py='8px'
            borderBottom='2px solid'
            borderColor={activePage === item.name ? '#a09e9e' : 'transparent'}
            fontSize='24px'
            fontWeight='900'
            color={activePage === item.name ? '#363636' : 'black'}
            cursor='pointer'
            onClick={() => {
              navigate(item.path);
              setActivePage(item.name);
            }}
          >
            {item.name}
          </Text>
        ))}
      </HStack>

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
        // onClick={() => navigate('/login')}
      >
        Login
      </Button>

      <Icon
        as={TfiMenu}
        w='32px'
        h='32px'
        display={{ base: 'block', lg: 'none' }}
        onClick={onOpen}
      />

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
                    fontWeight='900'
                    onClick={() => {
                      navigate(item.path);
                      onClose();
                    }}
                  >
                    {item.name}
                  </Text>
                ))}
              </VStack>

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
                // onClick={() => navigate('/login')}
              >
                Login
              </Button>
            </Flex>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Flex>
  );
};

export default Navbar;

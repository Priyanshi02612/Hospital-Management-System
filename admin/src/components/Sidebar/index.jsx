import { Box, Flex, Icon, Text, useDisclosure } from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import { TiHome } from 'react-icons/ti';
import { RiLogoutBoxFill } from 'react-icons/ri';
import { AiFillMessage } from 'react-icons/ai';
import { FaUserDoctor } from 'react-icons/fa6';
import { MdAddModerator } from 'react-icons/md';
import { IoPersonAddSharp } from 'react-icons/io5';
import { useLocation, useNavigate } from 'react-router';
import { FiMenu } from 'react-icons/fi';
import SidebarDrawer from '../SidebarDrawer';
import LogoutModal from '../LogoutModal';
import { AuthContext } from '../../context/AuthContext';

const navItems = [
  {
    icon: TiHome,
    path: '/',
    text: 'home',
  },
  {
    icon: AiFillMessage,
    path: '/messages',
    text: 'messages',
  },
  {
    icon: FaUserDoctor,
    path: '/doctors',
    text: 'doctors',
  },
  {
    icon: MdAddModerator,
    path: '/doctor/new',
    text: 'doctor',
  },
  {
    icon: IoPersonAddSharp,
    path: '/admin/new',
    text: 'admin',
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const { isOpen, onOpen, onClose } = useDisclosure();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [show, setShow] = useState(false);

  let defaultTab = 'home';
  if (location.pathname.includes('/admin/new')) {
    defaultTab = 'admin';
  } else if (location.pathname.includes('/doctor/new')) {
    defaultTab = 'doctor';
  } else if (location.pathname.includes('/doctors')) {
    defaultTab = 'doctors';
  } else if (location.pathname.includes('/messages')) {
    defaultTab = 'messages';
  } else if (location.pathname === '/') {
    defaultTab = 'home';
  }

  const [activePage, setActivePage] = useState(defaultTab);

  useEffect(() => {
    if (location.pathname.includes('admin')) {
      return setActivePage('admin');
    }

    if (location.pathname.includes('doctor/new')) {
      return setActivePage('doctor');
    }

    if (location.pathname.includes('doctors')) {
      return setActivePage('doctors');
    }

    if (location.pathname.includes('messages')) {
      return setActivePage('messages');
    }

    if (location.pathname === '/') {
      return setActivePage('home');
    }

    return setActivePage('home');
  }, [location.pathname]);

  const handleTabChange = (tab, name) => {
    navigate(tab);
    setActivePage(name);
    setShow(false);
    onClose();
  };

  return (
    <>
      {user && (
        <Flex
          display={{ base: 'none', xl: 'flex' }}
          flexDir='column'
          h='100%'
          justifyContent='center'
          color='white'
          p='12px'
          gap='20px'
          bg='transparent'
          w='fit-content'
        >
          {navItems.map((item, index) => (
            <Flex
              key={index}
              alignItems='center'
              justifyContent='center'
              p='12px'
              display={
                user?.role === 'subadmin' && item.text === 'admin'
                  ? 'none'
                  : 'flex'
              }
              bg={activePage === item.text ? '#e5e5e5' : 'transparent'}
              borderRadius='8px'
              cursor='pointer'
              onClick={() => handleTabChange(item.path, item.text)}
            >
              <Icon
                as={item.icon}
                w='50px'
                h='50px'
                color={activePage === item.text ? '#3dacbe' : 'white'}
              />
            </Flex>
          ))}

          <Flex
            alignItems='center'
            justifyContent='center'
            flexDir='column'
            p='12px'
            bg='transparent'
            borderRadius='8px'
            cursor='pointer'
            onClick={() => setIsModalOpen(true)}
          >
            <Icon as={RiLogoutBoxFill} w='50px' h='50px' color='white' />

            <Text fontSize='20px' fontWeight='700'>
              Logout
            </Text>
          </Flex>
        </Flex>
      )}

      <Box
        position='relative'
        display={{ base: 'block', xl: 'none' }}
        onClick={onOpen}
      >
        <Icon
          as={FiMenu}
          position='absolute'
          display={show ? 'none' : 'block'}
          top='14px'
          left='16px'
          width='40px'
          height='40px'
          cursor='pointer'
          zIndex='999'
        />
      </Box>

      <SidebarDrawer
        isOpen={isOpen}
        onClose={onClose}
        handleTabChange={handleTabChange}
        activePage={activePage}
        navItems={navItems}
      />

      <LogoutModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
    </>
  );
};

export default Sidebar;

import { Box, Flex, Icon, Text, useDisclosure, VStack, Tooltip, Image } from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import { TiHome } from 'react-icons/ti';
import { RiLogoutBoxFill } from 'react-icons/ri';
import { AiFillMessage } from 'react-icons/ai';
import { FaUserDoctor } from 'react-icons/fa6';
import { MdAddModerator } from 'react-icons/md';
import { IoPersonAddSharp } from 'react-icons/io5';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import SidebarDrawer from '../SidebarDrawer';
import LogoutModal from '../LogoutModal';
import { AuthContext } from '../../context/AuthContext';
import logo from '../../assets/logo.png';

const navItems = [
  {
    icon: TiHome,
    path: '/',
    text: 'home',
    label: 'Dashboard',
  },
  {
    icon: AiFillMessage,
    path: '/messages',
    text: 'messages',
    label: 'Messages',
  },
  {
    icon: FaUserDoctor,
    path: '/doctors',
    text: 'doctors',
    label: 'Doctors',
  },
  {
    icon: MdAddModerator,
    path: '/doctor/new',
    text: 'doctor',
    label: 'Add Doctor',
  },
  {
    icon: IoPersonAddSharp,
    path: '/admin/new',
    text: 'admin',
    label: 'Add Admin',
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
          direction="column"
          justify="space-between"
          align="center"
          h="100%"
          py="24px"
        >
          <Box cursor="pointer" onClick={() => navigate('/')}>
            <Image src={logo} h="40px" objectFit="contain" />
          </Box>

          <VStack spacing="16px" w="100%">
            {navItems.map((item, index) => {
              if (user?.role === 'subadmin' && item.text === 'admin') return null;
              const isActive = activePage === item.text;
              return (
                <Tooltip key={index} label={item.label} placement="right" hasArrow bg="darkSlate.800" color="white" borderRadius="8px">
                  <Flex
                    align="center"
                    justify="center"
                    w="52px"
                    h="52px"
                    borderRadius="16px"
                    bg={isActive ? 'brand.500' : 'transparent'}
                    color={isActive ? 'white' : 'darkSlate.400'}
                    boxShadow={isActive ? '0 4px 14px rgba(13, 148, 136, 0.4)' : 'none'}
                    cursor="pointer"
                    transition="all 0.2s"
                    _hover={{
                      bg: isActive ? 'brand.600' : 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                    }}
                    onClick={() => handleTabChange(item.path, item.text)}
                  >
                    <Icon as={item.icon} w="24px" h="24px" />
                  </Flex>
                </Tooltip>
              );
            })}
          </VStack>

          <Tooltip label="Logout" placement="right" hasArrow bg="red.600" color="white" borderRadius="8px">
            <Flex
              align="center"
              justify="center"
              w="52px"
              h="52px"
              borderRadius="16px"
              color="red.400"
              cursor="pointer"
              transition="all 0.2s"
              _hover={{
                bg: 'rgba(239, 68, 68, 0.15)',
                color: 'red.300',
              }}
              onClick={() => setIsModalOpen(true)}
            >
              <Icon as={RiLogoutBoxFill} w="24px" h="24px" />
            </Flex>
          </Tooltip>
        </Flex>
      )}

      <Box
        position="relative"
        display={{ base: 'block', xl: 'none' }}
        onClick={onOpen}
      >
        <Icon
          as={FiMenu}
          position="absolute"
          display={show ? 'none' : 'block'}
          top="14px"
          left="16px"
          width="32px"
          height="32px"
          color="darkSlate.800"
          cursor="pointer"
          zIndex="999"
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

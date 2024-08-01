import React, { useEffect, useState } from 'react';
import { Box, Flex, Icon } from '@chakra-ui/react';
import { TiHome } from 'react-icons/ti';
import { AiFillMessage } from 'react-icons/ai';
import { FaUserDoctor } from 'react-icons/fa6';
import { Outlet, useLocation, useNavigate } from 'react-router';
import AddPopover from '../AddPopover';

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
];

const MobileLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  let defaultTab = 'default';
  if (location.pathname.includes('/doctors')) {
    defaultTab = 'doctors';
  } else if (location.pathname.includes('/messages')) {
    defaultTab = 'messages';
  } else if (location.pathname === '/') {
    defaultTab = 'home';
  }

  const [activePage, setActivePage] = useState(defaultTab);

  useEffect(() => {
    if (location.pathname.includes('doctors')) {
      return setActivePage('doctors');
    }

    if (location.pathname.includes('messages')) {
      return setActivePage('messages');
    }

    if (location.pathname === '/') {
      return setActivePage('home');
    }

    return setActivePage('default');
  }, [location.pathname]);

  const handleTabChange = (tab, name) => {
    navigate(tab);
    setActivePage(name);
  };

  return (
    <>
      <Box h={`calc(${window.innerHeight}px - 84px)`} overflow='auto'>
        {activePage === 'home' && (
          <AddPopover handleTabChange={handleTabChange} />
        )}

        <Outlet />
      </Box>

      <Box
        w='100%'
        h='96px'
        borderRadius='24px 24px 0 0'
        bg='#f3f3f3'
        position='fixed'
        bottom={0}
      >
        <Flex justifyContent='space-evenly' p='12px'>
          {navItems.map((item, index) => (
            <Flex
              key={index}
              alignItems='center'
              justifyContent='center'
              p='12px 40px'
              bg={activePage === item.text ? '#205ca6' : 'white'}
              borderRadius='20px'
              cursor='pointer'
              onClick={() => handleTabChange(item.path, item.text)}
            >
              <Icon
                as={item.icon}
                w='30px'
                h='30px'
                color={activePage === item.text ? 'white' : '#205ca6'}
              />
            </Flex>
          ))}
        </Flex>
      </Box>
    </>
  );
};

export default MobileLayout;

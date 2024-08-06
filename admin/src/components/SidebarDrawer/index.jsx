import {
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Icon,
  Text,
} from '@chakra-ui/react';
import React, { useContext, useState } from 'react';
import { RiLogoutBoxFill } from 'react-icons/ri';
import '../../index.css';
import { AuthContext } from '../../context/AuthContext';
import LogoutModal from '../LogoutModal';

const SidebarDrawer = ({
  isOpen,
  onClose,
  navItems,
  handleTabChange,
  activePage,
}) => {
  const { user } = useContext(AuthContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Drawer isOpen={isOpen} placement='left' onClose={onClose}>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton color='white' />

        <DrawerBody className='arsenal-sc'>
          <Flex
            flexDir='column'
            h='100%'
            justifyContent='center'
            color='white'
            p='12px'
            gap='20px'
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

          <LogoutModal
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
          />
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default SidebarDrawer;

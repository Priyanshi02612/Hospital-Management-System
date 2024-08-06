import {
  Flex,
  Icon,
  Text,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  Button,
  useDisclosure,
} from '@chakra-ui/react';
import React, { useState, useContext } from 'react';
import { RiLogoutBoxFill } from 'react-icons/ri';
import { AuthContext } from '../../context/AuthContext';

const LogoutModal = ({ isModalOpen, setIsModalOpen }) => {
  const { onClose } = useDisclosure();
  const [loggingOutUser, setLoggingOutUser] = useState(false);
  const { setUserId } = useContext(AuthContext);

  const handleLogOutUser = () => {
    setLoggingOutUser(true);

    setTimeout(() => {
      localStorage.removeItem('userId');
      localStorage.removeItem('token');
      setUserId(null);

      setLoggingOutUser(false);
    }, [2000]);
  };

  return (
    <Modal isOpen={isModalOpen} onClose={onClose} isCentered>
      <ModalOverlay />

      <ModalContent bg='transparent !important' boxShadow='none'>
        <ModalBody
          className='arsenal-sc'
          display='flex'
          alignItems='center'
          justifyContent='center'
          flexDir='column'
          gap='40px'
          p='32px 60px !important'
          bg='#f3f3f3'
          borderRadius='20px'
          boxShadow='lg'
        >
          <Flex
            flexDir='column'
            gap='20px'
            alignItems='center'
            justifyContent='center'
          >
            <Icon as={RiLogoutBoxFill} w='50px' h='50px' color='#1a60ac' />

            <Text fontSize='20px' fontWeight='600'>
              Are you sure to want logout?
            </Text>
          </Flex>

          <Flex gap='20px'>
            <Button
              flex='1'
              border='none'
              letterSpacing='2px'
              bg='#1a60ac'
              color='white'
              _hover={{
                bg: '#3dacbe',
              }}
              onClick={() => setIsModalOpen(false)}
            >
              Cancle
            </Button>

            <Button
              flex='1'
              border='none'
              letterSpacing='2px'
              bg='#1a60ac'
              color='white'
              _hover={{
                bg: '#3dacbe',
              }}
              isLoading={loggingOutUser}
              onClick={handleLogOutUser}
            >
              Yes
            </Button>
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default LogoutModal;

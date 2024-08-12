import {
  Button,
  Flex,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  Text,
} from '@chakra-ui/react';
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router';
import { AppointmentContext } from '../../context/AppointmentContext';

const LoginModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [navigating, setNavigating] = useState(false);
  const { setGettingAppointment } = useContext(AppointmentContext);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size='lg' isCentered>
      <ModalOverlay />

      <ModalContent>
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
          <Text fontSize='20px' fontWeight='600' textAlign='center'>
            You are not able to book appointment without login.
          </Text>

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
              onClick={() => {
                setGettingAppointment(false);
                onClose();
              }}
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
              isLoading={navigating}
              onClick={() => {
                setNavigating(true);

                setTimeout(() => {
                  setNavigating(false);
                  navigate('/login');
                }, [1000]);
              }}
            >
              Login
            </Button>
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default LoginModal;

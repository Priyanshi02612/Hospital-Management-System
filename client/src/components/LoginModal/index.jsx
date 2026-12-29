import React from 'react';
import {
  Button,
  Flex,
  Icon,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Text,
  VStack,
  HStack,
} from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LuLock } from 'react-icons/lu';

const LoginModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
      <ModalOverlay bg="rgba(16, 43, 80, 0.45)" />
      <ModalContent borderRadius="12px" border="1px solid #E2E8F0" p="8px">
        <ModalCloseButton />
        <ModalBody py="24px" px="20px">
          <VStack spacing="16px" textAlign="center">
            <Flex
              w="52px"
              h="52px"
              borderRadius="full"
              bg="#EEF4FB"
              color="#174B87"
              align="center"
              justify="center"
            >
              <Icon as={LuLock} w="24px" h="24px" />
            </Flex>
            <Text fontSize="19px" fontWeight="800" color="#102B50">
              Sign In Required
            </Text>
            <Text fontSize="14px" color="#64748B" lineHeight="1.6">
              Please sign in or create a free patient account to complete and manage your appointment booking.
            </Text>

            <HStack spacing="12px" w="100%" pt="8px">
              <Button
                flex="1"
                variant="outlineBlue"
                onClick={() => {
                  onClose();
                  navigate('/register', { state: { from: location } });
                }}
              >
                Register
              </Button>
              <Button
                flex="1"
                variant="primaryBlue"
                onClick={() => {
                  onClose();
                  navigate('/login', { state: { from: location } });
                }}
              >
                Sign In
              </Button>
            </HStack>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default LoginModal;

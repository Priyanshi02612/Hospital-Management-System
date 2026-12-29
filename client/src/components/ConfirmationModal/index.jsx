import React from 'react';
import {
  Button,
  HStack,
  Icon,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack,
  Flex,
} from '@chakra-ui/react';
import { LuAlertCircle } from 'react-icons/lu';

const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmColorScheme = 'red',
  isLoading = false,
  children,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="md">
      <ModalOverlay bg="rgba(16, 43, 80, 0.45)" />
      <ModalContent borderRadius="12px" border="1px solid #E2E8F0">
        <ModalHeader fontSize="18px" fontWeight="700" color="#172B3D" pb="8px">
          <HStack spacing="10px">
            <Flex
              w="34px"
              h="34px"
              borderRadius="8px"
              bg={confirmColorScheme === 'red' ? '#FEF2F2' : '#EEF4FB'}
              color={confirmColorScheme === 'red' ? '#DC2626' : '#174B87'}
              align="center"
              justify="center"
            >
              <Icon as={LuAlertCircle} w="18px" h="18px" />
            </Flex>
            <Text>{title}</Text>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody pt="4px">
          <VStack align="stretch" spacing="14px">
            <Text fontSize="14px" color="#64748B" lineHeight="1.6">
              {message}
            </Text>
            {children}
          </VStack>
        </ModalBody>
        <ModalFooter gap="10px">
          <Button variant="glass" size="sm" onClick={onClose} isDisabled={isLoading}>
            {cancelText}
          </Button>
          <Button
            colorScheme={confirmColorScheme}
            size="sm"
            onClick={onConfirm}
            isLoading={isLoading}
          >
            {confirmText}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default ConfirmationModal;

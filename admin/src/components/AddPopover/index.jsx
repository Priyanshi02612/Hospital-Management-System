import React from 'react';
import {
  Flex,
  Icon,
  Popover,
  PopoverContent,
  useDisclosure,
  Portal,
  Text,
  PopoverBody,
  PopoverTrigger,
} from '@chakra-ui/react';
import { HiOutlinePlus } from 'react-icons/hi';
import { MdAddModerator } from 'react-icons/md';
import { IoPersonAddSharp } from 'react-icons/io5';

const AddPopover = ({ handleTabChange }) => {
  const { onClose, isOpen, onOpen } = useDisclosure();

  return (
    <Popover isOpen={isOpen} onClose={onClose} placement='top-end'>
      <PopoverTrigger>
        <Flex
          bg='#f3f3f3'
          w='fit-content'
          p='12px'
          borderRadius='50%'
          position='absolute'
          bottom='112px'
          right='20px'
          zIndex='99'
          onClick={onOpen}
          cursor='pointer'
        >
          <Icon as={HiOutlinePlus} w='32px' h='32px' color='#205ca6' />
        </Flex>
      </PopoverTrigger>

      <Portal>
        <PopoverContent className='arsenal-sc' w='fit-content'>
          <PopoverBody>
            <Flex alignItems='center' gap='4px'>
              <Icon as={MdAddModerator} color='#3dacbe' w='20px' h='20px' />

              <Text
                fontWeight='600'
                fontSize='20px'
                onClick={() => {
                  handleTabChange('/doctor/new', 'doctor');
                  onClose();
                }}
                cursor='pointer'
              >
                Add Doctor
              </Text>
            </Flex>

            <Flex alignItems='center' gap='4px'>
              <Icon as={IoPersonAddSharp} color='#3dacbe' w='20px' h='20px' />

              <Text
                fontWeight='600'
                fontSize='20px'
                onClick={() => {
                  handleTabChange('/admin/new', 'admin');
                  onClose();
                }}
                cursor='pointer'
              >
                Add Admin
              </Text>
            </Flex>
          </PopoverBody>
        </PopoverContent>
      </Portal>
    </Popover>
  );
};

export default AddPopover;

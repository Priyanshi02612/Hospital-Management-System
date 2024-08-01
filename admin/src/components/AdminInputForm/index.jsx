import React, { useState } from 'react';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Icon,
  Input,
  InputGroup,
  InputRightElement,
  Select,
} from '@chakra-ui/react';
import { PiEyeClosedDuotone, PiEyeDuotone } from 'react-icons/pi';

const AdminInputForm = () => {
  const [showPass, setShowPass] = useState(false);

  return (
    <Box>
      <Flex
        gap='8px'
        alignItems='center'
        flexDir={{ base: 'column', md: 'row' }}
      >
        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            First name
          </FormLabel>

          <Input
            type='text'
            placeholder='Enter first name'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
          />
        </FormControl>

        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Last name
          </FormLabel>

          <Input
            type='text'
            placeholder='Enter last name'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
          />
        </FormControl>
      </Flex>

      <Flex
        alignItems='center'
        gap='8px'
        flexDir={{ base: 'column', md: 'row' }}
      >
        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Email
          </FormLabel>

          <Input
            type='text'
            placeholder='Enter email'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
          />
        </FormControl>

        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Phone
          </FormLabel>

          <Input
            type='text'
            placeholder='Enter phone'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
          />
        </FormControl>
      </Flex>

      <Flex
        alignItems='center'
        gap='8px'
        flexDir={{ base: 'column', md: 'row' }}
      >
        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            NIC
          </FormLabel>

          <Input
            type='text'
            placeholder='Enter nic'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
          />
        </FormControl>

        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Date of birth
          </FormLabel>

          <Input
            type='date'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
          />
        </FormControl>
      </Flex>

      <Flex
        alignItems='center'
        gap='8px'
        flexDir={{ base: 'column', md: 'row' }}
      >
        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Gender
          </FormLabel>

          <Select
            _focusVisible={{
              borderColor: '#3dacbe',
              boxShadow: '0 0 0 1px #3dacbe',
            }}
          >
            <option value=''>Select gender</option>
            <option value='male'>Male</option>
            <option value='female'>Female</option>
          </Select>
        </FormControl>

        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Password
          </FormLabel>

          <InputGroup>
            <Input
              type={showPass ? 'text' : 'password'}
              placeholder='Enter password'
              borderWidth='0px 0px 2px 0px'
              borderRadius='0'
              _focusVisible={{
                borderBottomColor: '#3dacbe',
              }}
            />

            <InputRightElement width='4.5rem'>
              <Icon
                as={showPass ? PiEyeDuotone : PiEyeClosedDuotone}
                cursor='pointer'
                w='20px'
                h='20px'
                onClick={() => setShowPass(!showPass)}
              />
            </InputRightElement>
          </InputGroup>
        </FormControl>
      </Flex>

      <Box textAlign='end' mt='64px'>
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
        >
          Add admin
        </Button>
      </Box>
    </Box>
  );
};

export default AdminInputForm;

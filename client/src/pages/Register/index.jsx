import React from 'react';
import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  FormControl,
  FormLabel,
  Icon,
  Image,
  Input,
  Select,
  Text,
} from '@chakra-ui/react';
import signinImage from '../../assets/signin.png';
import { FcGoogle } from 'react-icons/fc';
import logo from '../../assets/logo.png';
import { useNavigate } from 'react-router';

const departments = [
  'Pediatrics',
  'Orthopedics',
  'Cardiology',
  'Neurology',
  'Oncology',
  'Radiology',
  'Physical Therapy',
  'Dermatology',
  'ENT',
];

const Register = () => {
  const navigate = useNavigate();

  return (
    <Flex h='100vh' overflow='hidden'>
      <Box
        position='absolute'
        top='0'
        left={{ base: '48%', xl: '50%' }}
        zIndex='-1'
        w='100px'
        h='100px'
        bg='#1a60ac'
      ></Box>

      <Box
        position='absolute'
        bottom='0'
        right={{ base: '51%', xl: '50%' }}
        zIndex='-1'
        w='100px'
        h='100px'
        bg='#e5e5e5'
      ></Box>

      <Flex
        display={{ base: 'none', lg: 'flex' }}
        flex='1'
        bg='linear-gradient(360deg, #15375b, #1765b4)'
        borderBottomRightRadius='100px'
        alignItems='center'
        justifyContent='center'
        flexDir='column'
        p='20px'
      >
        <Image src={signinImage} />

        <Text
          fontSize='24px'
          fontWeight='900'
          color='#e5e5e5'
          textAlign='center'
          maxW='500px'
        >
          Medical functional is most focused in helping you discover your most
          beautiful smile.
        </Text>
      </Flex>

      <Flex
        flex='1'
        bg={{
          base: 'linear-gradient(360deg, #15375b, #1765b4)',
          lg: 'linear-gradient(360deg, #e5e5e5, #ceddf7)',
        }}
        borderTopLeftRadius={{ base: '0', lg: '100px' }}
        p={{ base: '24px', md: '36px', xl: '20px' }}
        justifyContent='center'
        alignItems='center'
      >
        <Card
          w={{ base: 'fit-content', '2xl': '800px' }}
          height={{ base: '720px', md: '', lg: 'fit-content' }}
          overflowY='auto'
        >
          <CardBody p={{ base: '20px 40px', xl: '40px 80px' }}>
            <Flex justifyContent='center'>
              <Image src={logo} w='180px' />
            </Flex>

            <Text
              display={{ base: 'block', lg: 'none' }}
              fontSize={{ base: '14px', md: '20px' }}
              fontWeight='900'
              color={{ base: '', lg: '#e5e5e5' }}
              textAlign='center'
              maxW='500px'
            >
              Medical functional is most focused in helping you discover your
              most beautiful smile.
            </Text>

            <Text
              textAlign='center'
              fontSize='32px'
              fontWeight='900'
              color='#c51b62'
            >
              Sign Up
            </Text>

            <Text textAlign='center' fontWeight='700'>
              Create your account to login
            </Text>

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
                    borderBottomColor: '#c51b62',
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
                    borderBottomColor: '#c51b62',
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
                    borderBottomColor: '#c51b62',
                  }}
                />
              </FormControl>

              <FormControl mt='12px'>
                <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
                  Password
                </FormLabel>

                <Input
                  type='text'
                  placeholder='Enter password'
                  borderWidth='0px 0px 2px 0px'
                  borderRadius='0'
                  _focusVisible={{
                    borderBottomColor: '#c51b62',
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
                    borderBottomColor: '#c51b62',
                  }}
                />
              </FormControl>

              <FormControl mt='12px'>
                <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
                  Date of birth
                </FormLabel>

                <Input
                  type='date'
                  placeholder='Enter your password'
                  borderWidth='0px 0px 2px 0px'
                  borderRadius='0'
                  _focusVisible={{
                    borderBottomColor: '#c51b62',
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
                  Department
                </FormLabel>

                <Select>
                  <option value=''>Select department</option>
                  {departments.map((department, index) => (
                    <option value='male' key={index}>
                      {department}
                    </option>
                  ))}
                </Select>
              </FormControl>

              <FormControl mt='12px'>
                <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
                  Password
                </FormLabel>

                <Input
                  type='text'
                  placeholder='Enter password'
                  borderWidth='0px 0px 2px 0px'
                  borderRadius='0'
                  _focusVisible={{
                    borderBottomColor: '#c51b62',
                  }}
                />
              </FormControl>
            </Flex>

            <Box textAlign='center'>
              <Button
                mt='12px'
                border='none'
                fontWeight='bold'
                fontSize='20px'
                letterSpacing='2px'
                bg='#c51b62'
                color='white'
                _hover={{
                  bg: '#1a60ac',
                }}
              >
                Sign up
              </Button>
            </Box>

            <Flex gap='4px' mt='12px' justifyContent='center'>
              <Text>Already have an account?</Text>

              <Text
                fontWeight='600'
                color='#1a60ac'
                _hover={{
                  color: '#c51b62',
                }}
                cursor='pointer'
                userSelect='none'
                onClick={() => navigate('/login')}
              >
                Login Here
              </Text>
            </Flex>
          </CardBody>
        </Card>
      </Flex>
    </Flex>
  );
};

export default Register;

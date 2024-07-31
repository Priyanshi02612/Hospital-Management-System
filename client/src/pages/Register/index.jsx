import React, { useState } from 'react';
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
  InputGroup,
  InputRightElement,
  Select,
  Text,
  useToast,
} from '@chakra-ui/react';
import signinImage from '../../assets/signin.png';
import logo from '../../assets/logo.png';
import { useNavigate } from 'react-router';
import { AuthService } from '../../services/auth.service';
import { PiEyeClosedDuotone, PiEyeDuotone } from 'react-icons/pi';

const Register = () => {
  const navigate = useNavigate();

  const [registerData, setRegisterData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    password: '',
    gender: '',
    dob: '',
    nic: '',
  });

  const [showPass, setShowPass] = useState(false);
  const [registeringUser, setRegisteringUser] = useState(false);
  const toast = useToast();

  const handleSignUp = async () => {
    try {
      setRegisteringUser(true);
      const response = await AuthService.patientRegister(registerData);

      if (response.success === true) {
        toast({
          title: response.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });

        navigate('/login');
      }
    } catch (error) {
      toast({
        title: error.response.data.message,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setRegisteringUser(false);
    }
  };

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
        p={{ base: '0px', xl: '20px' }}
        justifyContent='center'
        alignItems='center'
      >
        <Card
          w={{ base: '334px', sm: 'fit-content', '2xl': '800px' }}
          height={{
            base: '550px',
            md: '720px',
            lg: 'fit-content',
          }}
          overflowY='auto'
        >
          <CardBody p={{ base: '20px 40px', xl: '40px 80px' }}>
            <Flex justifyContent='center'>
              <Image
                src={logo}
                w='160px'
                cursor='pointer'
                onClick={() => navigate('/')}
              />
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
              color='#1d5ea9'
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
                    borderBottomColor: '#3dacbe',
                  }}
                  value={registerData.firstname}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      firstname: e.target.value,
                    })
                  }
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
                  value={registerData.lastname}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      lastname: e.target.value,
                    })
                  }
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
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      email: e.target.value,
                    })
                  }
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
                  value={registerData.phone}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      phone: e.target.value,
                    })
                  }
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
                  value={registerData.nic}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      nic: e.target.value,
                    })
                  }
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
                  value={registerData.dob}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      dob: e.target.value,
                    })
                  }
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
                  value={registerData.gender}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      gender: e.target.value,
                    })
                  }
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
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password: e.target.value,
                      })
                    }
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

            <Box textAlign='center'>
              <Button
                mt='12px'
                border='none'
                fontWeight='bold'
                fontSize='20px'
                letterSpacing='2px'
                bg='#3dacbe'
                color='white'
                _hover={{
                  bg: '#1a60ac',
                }}
                isLoading={registeringUser}
                onClick={handleSignUp}
              >
                Sign up
              </Button>
            </Box>

            <Flex
              gap='4px'
              mt='12px'
              justifyContent='center'
              alignItems='center'
              flexDir={{ base: 'column', md: 'row' }}
            >
              <Text>Already have an account?</Text>

              <Text
                fontWeight='600'
                color='#1a60ac'
                _hover={{
                  color: '#3dacbe',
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

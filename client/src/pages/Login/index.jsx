import React, { useContext, useState } from 'react';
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
  Text,
  useToast,
} from '@chakra-ui/react';
import signinImage from '../../assets/signin.png';
import { FcGoogle } from 'react-icons/fc';
import logo from '../../assets/logo.png';
import { useNavigate } from 'react-router';
import { AuthService } from '../../services/auth.service';
import { PiEyeDuotone, PiEyeClosedDuotone } from 'react-icons/pi';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [showPass, setShowPass] = useState(false);
  const [showRePass, setShowRePass] = useState(false);
  const [reEnteredPassword, setReEnteredPassword] = useState('');

  const [loginingUser, setLoginingUser] = useState(false);
  const [logining, setLogining] = useState(false);
  const toast = useToast();

  const { setUserId } = useContext(AuthContext);
  const department = localStorage.getItem('department');

  const { setProfilePic } = useContext(AuthContext);

  const handleSignIn = async () => {
    if (reEnteredPassword !== loginData.password) {
      return toast({
        title: 'Password does not match',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

    try {
      setLoginingUser(true);
      const response = await AuthService.login(loginData);
      setUserId(response.data._id);
      localStorage.setItem('userId', response.data._id);
      localStorage.setItem('token', response.token);

      if (response.success === true) {
        toast({
          title: response.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });

        if (department) {
          navigate('/doctors');
        } else {
          navigate('/');
        }
      }
    } catch (error) {
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setLoginingUser(false);
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (res) => {
      try {
        setLogining(true);
        const response = await axios.get(
          'https://www.googleapis.com/oauth2/v3/userinfo',
          {
            headers: {
              Authorization: `Bearer ${res.access_token}`,
            },
          }
        );

        localStorage.setItem('profilePic', response.data.picture);
        setProfilePic(response.data.picture);

        const userData = await AuthService.googleLogin(response.data);
        setUserId(userData.data._id);
        localStorage.setItem('userId', userData.data._id);
        localStorage.setItem('token', userData.token);

        toast({
          title: userData.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });

        if (department) {
          navigate('/doctors');
        } else {
          navigate('/');
        }
      } catch (error) {
        toast({
          title: error.response.data.error,
          status: 'error',
          duration: 2000,
          isClosable: true,
        });
      } finally {
        setLogining(false);
      }
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSignIn();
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
        h='100%'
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
          w={{ base: '334px', md: 'fit-content', '2xl': '800px' }}
          height={{
            base: '540px',
            md: 'auto',
          }}
          overflowY='auto'
        >
          <CardBody p={{ base: '20px 40px', xl: '40px 80px' }}>
            <Flex justifyContent='center'>
              <Image
                src={logo}
                w='100px'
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
              Sign In
            </Text>

            <Text textAlign='center' fontWeight='700'>
              Please Login To Continue
            </Text>

            <FormControl mt='12px'>
              <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
                Email
              </FormLabel>

              <Input
                type='text'
                placeholder='Enter your email'
                borderWidth='0px 0px 2px 0px'
                borderRadius='0'
                _focusVisible={{
                  borderBottomColor: '#3dacbe',
                }}
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                onKeyDown={(event) => handleKeyPress(event)}
              />
            </FormControl>

            <FormControl mt='12px'>
              <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
                Password
              </FormLabel>

              <InputGroup>
                <Input
                  type={showPass ? 'text' : 'password'}
                  placeholder='Enter your password'
                  borderWidth='0px 0px 2px 0px'
                  borderRadius='0'
                  _focusVisible={{
                    borderBottomColor: '#3dacbe',
                  }}
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  onKeyDown={(event) => handleKeyPress(event)}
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

            <FormControl mt='12px'>
              <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
                Confirm Password
              </FormLabel>

              <InputGroup>
                <Input
                  type={showRePass ? 'text' : 'password'}
                  placeholder='Re-enter your password'
                  borderWidth='0px 0px 2px 0px'
                  borderRadius='0'
                  _focusVisible={{
                    borderBottomColor: '#3dacbe',
                  }}
                  value={reEnteredPassword}
                  onChange={(e) => setReEnteredPassword(e.target.value)}
                  onKeyDown={(event) => handleKeyPress(event)}
                />

                <InputRightElement width='4.5rem'>
                  <Icon
                    as={showRePass ? PiEyeDuotone : PiEyeClosedDuotone}
                    cursor='pointer'
                    w='20px'
                    h='20px'
                    onClick={() => setShowRePass(!showRePass)}
                  />
                </InputRightElement>
              </InputGroup>
            </FormControl>

            <Text
              textAlign='end'
              fontSize='14px'
              cursor='pointer'
              userSelect='none'
              _hover={{
                color: '#3dacbe',
              }}
            >
              Forgot your password?
            </Text>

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
                isLoading={loginingUser}
                onClick={handleSignIn}
                onKeyDown={(event) => handleKeyPress(event)}
              >
                Sign in
              </Button>
            </Box>

            <Text mt='12px' textAlign='center'>
              OR
            </Text>

            <Box textAlign='center'>
              <Button
                fontWeight='600'
                fontSize='20px'
                letterSpacing='2px'
                gap='4px'
                alignItems='center'
                isLoading={logining}
                onClick={handleGoogleLogin}
              >
                <Icon as={FcGoogle} />

                <Text>Sign in with Google</Text>
              </Button>
            </Box>

            <Flex
              gap='4px'
              mt='12px'
              justifyContent='center'
              alignItems='center'
              flexDir={{ base: 'column', md: 'row' }}
            >
              <Text>Don't have an account?</Text>

              <Text
                fontWeight='600'
                color='#1a60ac'
                _hover={{
                  color: '#3dacbe',
                }}
                cursor='pointer'
                userSelect='none'
                onClick={() => navigate('/register')}
              >
                Register now
              </Text>
            </Flex>
          </CardBody>
        </Card>
      </Flex>
    </Flex>
  );
};

export default Login;

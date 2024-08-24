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
import logo from '../../assets/logo.png';
import { useNavigate } from 'react-router';
import { PiEyeDuotone, PiEyeClosedDuotone } from 'react-icons/pi';
import { AuthService } from '../../service/auth.service';
import { AuthContext } from '../../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    reference: '',
  });

  const [showPass, setShowPass] = useState(false);

  const [loginingUser, setLoginingUser] = useState(false);
  const toast = useToast();

  const { setUserId } = useContext(AuthContext);

  const handleSignIn = async () => {
    if (loginData.reference && loginData.reference.length < 8) {
      return toast({
        title: 'Reference code must have 8 characters .',
        status: 'warning',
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
      setLoginingUser(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSignIn();
    }
  };

  return (
    <Flex h='100vh' overflow='hidden'>
      <Flex
        flex='1'
        h='100%'
        bg={{
          base: 'linear-gradient(140deg, #3dacbe, #205ca6)',
          lg: 'linear-gradient(140deg, #205ca6, #3dacbe)',
        }}
        p={{ base: '0px', xl: '20px' }}
        justifyContent='center'
        alignItems='center'
      >
        <Card
          w={{ base: '334px', md: 'fit-content', lg: '620px', xl: '800px' }}
          height={{
            base: '540px',
            md: 'auto',
          }}
          overflowY='auto'
        >
          <CardBody p={{ base: '20px 40px', xl: '40px 80px' }}>
            <Flex justifyContent='center'>
              <Image src={logo} w='100px' />
            </Flex>

            <Text
              fontWeight='900'
              fontSize='24px'
              textAlign='center'
              color='#1d5ea9'
            >
              Welcome to ZeeCare
            </Text>

            <Text textAlign='center'>
              Only Admins Are Allowed To Access These Resources!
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

            <FormControl mt='12px'>
              <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
                Reference code
              </FormLabel>

              <Input
                type='text'
                placeholder='Enter you reference code'
                borderWidth='0px 0px 2px 0px'
                borderRadius='0'
                _focusVisible={{
                  borderBottomColor: '#3dacbe',
                }}
                value={loginData.reference}
                onChange={(e) =>
                  setLoginData({ ...loginData, reference: e.target.value })
                }
                onKeyDown={(event) => handleKeyPress(event)}
              />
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
              Forgot your reference code?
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
          </CardBody>
        </Card>
      </Flex>
    </Flex>
  );
};

export default Login;

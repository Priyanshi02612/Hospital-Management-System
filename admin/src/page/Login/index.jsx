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
  Text,
} from '@chakra-ui/react';
import logo from '../../assets/logo.png';
import { useNavigate } from 'react-router';
import { PiEyeDuotone, PiEyeClosedDuotone } from 'react-icons/pi';

const Login = () => {
  const navigate = useNavigate();

  const [showPass, setShowPass] = useState(false);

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
                w='160px'
                cursor='pointer'
                onClick={() => navigate('/')}
              />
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
                onClick={() => navigate('/')}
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

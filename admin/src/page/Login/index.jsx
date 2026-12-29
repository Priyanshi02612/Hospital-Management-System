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
  VStack,
  HStack,
  Badge,
} from '@chakra-ui/react';
import logo from '../../assets/logo.png';
import { useNavigate } from 'react-router-dom';
import { PiEyeDuotone, PiEyeClosedDuotone } from 'react-icons/pi';
import { AuthService } from '../../service/auth.service';
import { AuthContext } from '../../context/AuthContext';
import { FaShieldAlt } from 'react-icons/fa';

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
        title: 'Reference code must have at least 8 characters.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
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
          title: response.message || 'Admin login successful',
          status: 'success',
          duration: 3000,
          isClosable: true,
          position: 'top-right',
        });

        navigate('/');
      }
    } catch (error) {
      toast({
        title: error?.response?.data?.error || 'Authentication failed',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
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
    <Flex minH="100vh" bgGradient="linear(to-br, darkSlate.900, brand.900)" align="center" justify="center" p="20px" position="relative" overflow="hidden">
      <Box
        position="absolute"
        w="500px"
        h="500px"
        bg="brand.500"
        opacity="0.1"
        borderRadius="full"
        filter="blur(100px)"
      />

      <Card
        w="100%"
        maxW="460px"
        borderRadius="24px"
        boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.4)"
        border="1px solid rgba(255, 255, 255, 0.15)"
        bg="rgba(255, 255, 255, 0.95)"
        backdropFilter="blur(16px)"
      >
        <CardBody p={{ base: '28px', sm: '40px' }}>
          <VStack spacing="24px" align="stretch">
            <VStack spacing="8px" align="center">
              <HStack spacing="10px">
                <Image src={logo} h="44px" />
                <Badge colorScheme="teal" borderRadius="full" px="10px" py="4px" fontSize="11px">
                  <HStack spacing="4px">
                    <Icon as={FaShieldAlt} />
                    <Text>Admin Portal</Text>
                  </HStack>
                </Badge>
              </HStack>
              <Text fontSize="24px" fontWeight="800" color="darkSlate.900" pt="8px">
                ZeeCare Command Center
              </Text>
              <Text fontSize="13px" color="darkSlate.500" textAlign="center">
                Authorized administrative access only
              </Text>
            </VStack>

            <VStack spacing="16px" align="stretch">
              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
                  Admin Email
                </FormLabel>
                <Input
                  type="email"
                  placeholder="admin@zeecare.com"
                  borderRadius="12px"
                  h="46px"
                  borderColor="darkSlate.200"
                  _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  onKeyDown={handleKeyPress}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
                  Password
                </FormLabel>
                <InputGroup>
                  <Input
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    borderRadius="12px"
                    h="46px"
                    borderColor="darkSlate.200"
                    _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    onKeyDown={handleKeyPress}
                  />
                  <InputRightElement h="46px">
                    <Icon
                      as={showPass ? PiEyeDuotone : PiEyeClosedDuotone}
                      cursor="pointer"
                      color="darkSlate.400"
                      w="20px"
                      h="20px"
                      onClick={() => setShowPass(!showPass)}
                    />
                  </InputRightElement>
                </InputGroup>
              </FormControl>

              <FormControl>
                <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
                  Reference Security Code
                </FormLabel>
                <Input
                  type="text"
                  placeholder="8-character security token"
                  borderRadius="12px"
                  h="46px"
                  borderColor="darkSlate.200"
                  _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
                  value={loginData.reference}
                  onChange={(e) => setLoginData({ ...loginData, reference: e.target.value })}
                  onKeyDown={handleKeyPress}
                />
              </FormControl>

              <Button
                variant="gradientBrand"
                size="lg"
                h="48px"
                borderRadius="12px"
                fontSize="15px"
                fontWeight="700"
                mt="8px"
                isLoading={loginingUser}
                onClick={handleSignIn}
              >
                Sign In to Admin Portal
              </Button>
            </VStack>
          </VStack>
        </CardBody>
      </Card>
    </Flex>
  );
};

export default Login;

import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Icon,
  Image,
  Input,
  InputGroup,
  InputRightElement,
  Link,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { LuEye, LuEyeOff, LuShieldCheck } from 'react-icons/lu';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import logo from '../../assets/logo.png';
import signinImage from '../../assets/signin.png';
import { AuthService } from '../../services/auth.service';
import { AuthContext } from '../../context/AuthContext';
import { SEOHead } from '../../components';
import { getErrorMessage } from '../../services/api';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { setSession, setProfilePic } = useContext(AuthContext);

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const redirectTo = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : '/dashboard';

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!loginData.email.trim() || !loginData.password) {
      return toast({
        title: 'Please enter both email and password.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }

    try {
      setSubmitting(true);
      const response = await AuthService.login(loginData);
      setSession(response.data, response.token);

      toast({
        title: response.message || 'Welcome back!',
        status: 'success',
        duration: 2500,
        isClosable: true,
        position: 'top-right',
      });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      toast({
        title: getErrorMessage(error, 'Login failed. Please verify your credentials.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (res) => {
      try {
        setGoogleLoading(true);
        const profileRes = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${res.access_token}` },
        });
        if (profileRes.data?.picture) {
          localStorage.setItem('profilePic', profileRes.data.picture);
          setProfilePic(profileRes.data.picture);
        }
        const userData = await AuthService.googleLogin(profileRes.data);
        setSession(userData.data, userData.token);

        toast({
          title: userData.message || 'Signed in with Google.',
          status: 'success',
          duration: 2500,
          isClosable: true,
          position: 'top-right',
        });
        navigate(redirectTo, { replace: true });
      } catch (error) {
        toast({
          title: getErrorMessage(error, 'Google login failed.'),
          status: 'error',
          duration: 3500,
          isClosable: true,
          position: 'top-right',
        });
      } finally {
        setGoogleLoading(false);
      }
    },
    onError: () => {
      toast({
        title: 'Google sign-in was cancelled.',
        status: 'info',
        duration: 2500,
        isClosable: true,
      });
    },
  });

  return (
    <Flex minH="100vh" bg="#F5F8FC">
      <SEOHead title="Patient Login" noindex />

      {/* Left Informational Panel */}
      <Flex
        display={{ base: 'none', lg: 'flex' }}
        flex="1"
        bg="#102B50"
        color="#FFFFFF"
        direction="column"
        align="center"
        justify="center"
        p="48px"
      >
        <VStack spacing="22px" maxW="440px" textAlign="center">
          <HStack spacing="10px" cursor="pointer" onClick={() => navigate('/')}>
            <Image src={logo} h="44px" alt="ZeeCare" />
            <Text fontSize="24px" fontWeight="800">
              ZeeCare Medical Center
            </Text>
          </HStack>

          <Image src={signinImage} alt="ZeeCare Patient Portal" maxW="320px" borderRadius="12px" />

          <Heading as="h2" fontSize="22px" fontWeight="700" lineHeight="1.35">
            Secure Patient Access to Your Care Journey
          </Heading>
          <Text fontSize="14px" color="#CBD5E1" lineHeight="1.7">
            Schedule specialist consultations, manage upcoming appointments, book health packages, and review your medical records in one place.
          </Text>
        </VStack>
      </Flex>

      {/* Right Login Card */}
      <Flex flex="1" align="center" justify="center" p={{ base: '20px', sm: '40px' }}>
        <Box
          as="form"
          onSubmit={handleSignIn}
          w="100%"
          maxW="440px"
          bg="#FFFFFF"
          border="1px solid #E2E8F0"
          borderRadius="12px"
          p={{ base: '24px', sm: '36px' }}
          boxShadow="0 10px 28px rgba(16, 43, 80, 0.06)"
        >
          <VStack spacing="20px" align="stretch">
            <VStack spacing="6px" align="center" textAlign="center">
              <Image src={logo} h="38px" cursor="pointer" onClick={() => navigate('/')} alt="ZeeCare" />
              <Heading as="h1" fontSize="24px" fontWeight="800" color="#102B50">
                Sign In to Your Account
              </Heading>
              <Text fontSize="13px" color="#64748B">
                Enter your registered email and password
              </Text>
            </VStack>

            <FormControl isRequired>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Email Address
              </FormLabel>
              <Input
                type="email"
                h="44px"
                placeholder="name@example.com"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              />
            </FormControl>

            <FormControl isRequired>
              <HStack justify="space-between" mb="4px">
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D" mb="0">
                  Password
                </FormLabel>
                <Link as={RouterLink} to="/forgot-password" fontSize="12px" fontWeight="600" color="#174B87">
                  Forgot password?
                </Link>
              </HStack>
              <InputGroup>
                <Input
                  type={showPass ? 'text' : 'password'}
                  h="44px"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                />
                <InputRightElement h="44px">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPass(!showPass)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    <Icon as={showPass ? LuEye : LuEyeOff} color="#64748B" />
                  </Button>
                </InputRightElement>
              </InputGroup>
            </FormControl>

            <Button
              type="submit"
              variant="primaryBlue"
              h="46px"
              fontSize="15px"
              isLoading={submitting}
              loadingText="Signing in..."
            >
              Sign In
            </Button>

            <HStack>
              <Divider borderColor="#E2E8F0" />
              <Text fontSize="11px" color="#64748B" whiteSpace="nowrap" px="8px">
                OR
              </Text>
              <Divider borderColor="#E2E8F0" />
            </HStack>

            <Button
              variant="glass"
              h="44px"
              fontSize="14px"
              leftIcon={<Icon as={FcGoogle} w="18px" h="18px" />}
              isLoading={googleLoading}
              onClick={handleGoogleLogin}
            >
              Continue with Google
            </Button>

            <Text fontSize="13px" textAlign="center" color="#64748B">
              New to ZeeCare?{' '}
              <Link as={RouterLink} to="/register" fontWeight="700" color="#174B87">
                Create Patient Account
              </Link>
            </Text>

            <HStack justify="center" spacing="6px" fontSize="12px" color="#64748B">
              <Icon as={LuShieldCheck} color="#079BA5" />
              <Text>Protected by encrypted session authentication</Text>
            </HStack>
          </VStack>
        </Box>
      </Flex>
    </Flex>
  );
};

export default Login;

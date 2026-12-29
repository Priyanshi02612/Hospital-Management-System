import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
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
  Select,
  SimpleGrid,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { LuEye, LuEyeOff } from 'react-icons/lu';
import logo from '../../assets/logo.png';
import signinImage from '../../assets/signin.png';
import { AuthService } from '../../services/auth.service';
import { AuthContext } from '../../context/AuthContext';
import { SEOHead } from '../../components';
import { getErrorMessage } from '../../services/api';

const Register = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { setSession } = useContext(AuthContext);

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
  const [submitting, setSubmitting] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSignUp = async (e) => {
    e.preventDefault();
    const required = ['firstname', 'lastname', 'email', 'phone', 'nic', 'dob', 'gender', 'password'];
    const missing = required.filter((f) => !String(registerData[f] || '').trim());
    if (missing.length > 0) {
      return toast({
        title: 'Please complete all required registration fields.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }
    if (registerData.password.length < 6) {
      return toast({
        title: 'Password must be at least 6 characters long.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }

    try {
      setSubmitting(true);
      const response = await AuthService.patientRegister(registerData);
      if (response.token && response.data) {
        setSession(response.data, response.token);
      }
      toast({
        title: response.message || 'Account created successfully!',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
      navigate(response.token ? '/dashboard' : '/login', { replace: true });
    } catch (error) {
      toast({
        title: getErrorMessage(error, 'Registration failed.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Flex minH="100vh" bg="#F5F8FC">
      <SEOHead title="Patient Registration" noindex />

      <Flex
        display={{ base: 'none', lg: 'flex' }}
        flex="0.9"
        bg="#102B50"
        color="#FFFFFF"
        direction="column"
        align="center"
        justify="center"
        p="48px"
      >
        <VStack spacing="22px" maxW="420px" textAlign="center">
          <HStack spacing="10px" cursor="pointer" onClick={() => navigate('/')}>
            <Image src={logo} h="44px" alt="ZeeCare" />
            <Text fontSize="24px" fontWeight="800">
              ZeeCare Medical Center
            </Text>
          </HStack>

          <Image src={signinImage} alt="Register at ZeeCare" maxW="300px" borderRadius="12px" />

          <Heading as="h2" fontSize="22px" fontWeight="700" lineHeight="1.35">
            Create Your Patient Profile
          </Heading>
          <Text fontSize="14px" color="#CBD5E1" lineHeight="1.7">
            Book specialist appointments online, access health checkup packages, and keep track of your family’s healthcare records.
          </Text>
        </VStack>
      </Flex>

      <Flex flex="1.2" align="center" justify="center" p={{ base: '20px', sm: '40px' }}>
        <Box
          as="form"
          onSubmit={handleSignUp}
          w="100%"
          maxW="620px"
          bg="#FFFFFF"
          border="1px solid #E2E8F0"
          borderRadius="12px"
          p={{ base: '24px', sm: '36px' }}
          boxShadow="0 10px 28px rgba(16, 43, 80, 0.06)"
        >
          <VStack spacing="18px" align="stretch">
            <VStack spacing="6px" align="center" textAlign="center">
              <Image src={logo} h="36px" cursor="pointer" onClick={() => navigate('/')} alt="ZeeCare" />
              <Heading as="h1" fontSize="24px" fontWeight="800" color="#102B50">
                Patient Registration
              </Heading>
              <Text fontSize="13px" color="#64748B">
                Enter your details below to create your ZeeCare account
              </Text>
            </VStack>

            <SimpleGrid columns={{ base: 1, sm: 2 }} spacing="14px">
              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">First Name</FormLabel>
                <Input
                  h="42px"
                  placeholder="John"
                  value={registerData.firstname}
                  onChange={(e) => setRegisterData({ ...registerData, firstname: e.target.value })}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Last Name</FormLabel>
                <Input
                  h="42px"
                  placeholder="Doe"
                  value={registerData.lastname}
                  onChange={(e) => setRegisterData({ ...registerData, lastname: e.target.value })}
                />
              </FormControl>
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, sm: 2 }} spacing="14px">
              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Email Address</FormLabel>
                <Input
                  type="email"
                  h="42px"
                  placeholder="john.doe@example.com"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Phone Number</FormLabel>
                <Input
                  h="42px"
                  placeholder="9876543210"
                  value={registerData.phone}
                  onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                />
              </FormControl>
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, sm: 2 }} spacing="14px">
              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">NIC / Government ID</FormLabel>
                <Input
                  h="42px"
                  placeholder="Enter ID Number"
                  value={registerData.nic}
                  onChange={(e) => setRegisterData({ ...registerData, nic: e.target.value })}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Date of Birth</FormLabel>
                <Input
                  type="date"
                  h="42px"
                  max={todayStr}
                  value={registerData.dob}
                  onChange={(e) => setRegisterData({ ...registerData, dob: e.target.value })}
                />
              </FormControl>
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, sm: 2 }} spacing="14px">
              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Gender</FormLabel>
                <Select
                  h="42px"
                  placeholder="Select Gender"
                  value={registerData.gender}
                  onChange={(e) => setRegisterData({ ...registerData, gender: e.target.value })}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </Select>
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Password</FormLabel>
                <InputGroup>
                  <Input
                    type={showPass ? 'text' : 'password'}
                    h="42px"
                    placeholder="Minimum 6 characters"
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  />
                  <InputRightElement h="42px">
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
            </SimpleGrid>

            <Button
              type="submit"
              variant="primaryBlue"
              h="46px"
              fontSize="15px"
              isLoading={submitting}
              loadingText="Creating Account..."
            >
              Create Account
            </Button>

            <Text fontSize="13px" textAlign="center" color="#64748B">
              Already have an account?{' '}
              <Link as={RouterLink} to="/login" fontWeight="700" color="#174B87">
                Sign In
              </Link>
            </Text>
          </VStack>
        </Box>
      </Flex>
    </Flex>
  );
};

export default Register;

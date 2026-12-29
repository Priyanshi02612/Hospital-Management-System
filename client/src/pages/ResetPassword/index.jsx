import React, { useState } from 'react';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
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
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';
import { LuEye, LuEyeOff } from 'react-icons/lu';
import logo from '../../assets/logo.png';
import { AuthService } from '../../services/auth.service';
import { SEOHead } from '../../components';
import { getErrorMessage } from '../../services/api';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();

  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      return toast({
        title: 'Missing password reset token.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
    if (password.length < 6) {
      return toast({
        title: 'Password must be at least 6 characters long.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
    }
    if (password !== confirmPassword) {
      return toast({
        title: 'Passwords do not match.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }

    try {
      setSubmitting(true);
      const res = await AuthService.resetPassword(token, password);
      toast({
        title: res.message || 'Password reset successfully!',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/login');
    } catch (error) {
      toast({
        title: getErrorMessage(error, 'Failed to reset password.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Flex minH="100vh" bg="#F5F8FC" align="center" justify="center" p="20px">
      <SEOHead title="Reset Password" noindex />
      <Box
        as="form"
        onSubmit={handleSubmit}
        w="100%"
        maxW="440px"
        bg="#FFFFFF"
        border="1px solid #E2E8F0"
        borderRadius="12px"
        p={{ base: '24px', sm: '36px' }}
        boxShadow="0 10px 28px rgba(16, 43, 80, 0.06)"
      >
        <VStack spacing="18px" align="stretch">
          <VStack spacing="6px" align="center" textAlign="center">
            <Image src={logo} h="38px" cursor="pointer" onClick={() => navigate('/')} alt="ZeeCare" />
            <Heading as="h1" fontSize="22px" fontWeight="800" color="#102B50">
              Set New Password
            </Heading>
            <Text fontSize="13px" color="#64748B">
              Choose a new strong password for your patient account.
            </Text>
          </VStack>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">New Password</FormLabel>
            <InputGroup>
              <Input
                type={showPass ? 'text' : 'password'}
                h="44px"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <InputRightElement h="44px">
                <Button variant="ghost" size="sm" onClick={() => setShowPass(!showPass)}>
                  <Icon as={showPass ? LuEye : LuEyeOff} color="#64748B" />
                </Button>
              </InputRightElement>
            </InputGroup>
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Confirm New Password</FormLabel>
            <Input
              type={showPass ? 'text' : 'password'}
              h="44px"
              placeholder="Repeat password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </FormControl>

          <Button type="submit" variant="primaryBlue" h="46px" isLoading={submitting}>
            Reset Password
          </Button>

          <Text fontSize="13px" textAlign="center" color="#64748B">
            <Link as={RouterLink} to="/login" fontWeight="700" color="#174B87">
              Back to Login
            </Link>
          </Text>
        </VStack>
      </Box>
    </Flex>
  );
};

export default ResetPassword;

import React, { useState } from 'react';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Image,
  Input,
  Link,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { AuthService } from '../../services/auth.service';
import { SEOHead } from '../../components';
import { getErrorMessage } from '../../services/api';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [devResetToken, setDevResetToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      return toast({
        title: 'Please enter a valid email address.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
    }

    try {
      setSubmitting(true);
      const res = await AuthService.forgotPassword(email);
      setSubmittedMsg(
        res.message || 'If an account exists with this email, reset instructions have been sent.'
      );
      if (res.devResetToken) {
        setDevResetToken(res.devResetToken);
      }
    } catch (error) {
      toast({
        title: getErrorMessage(error, 'Failed to process request.'),
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Flex minH="100vh" bg="#F5F8FC" align="center" justify="center" p="20px">
      <SEOHead title="Forgot Password" noindex />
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
              Forgot Password
            </Heading>
            <Text fontSize="13px" color="#64748B">
              Enter your registered email address and we will send you a password reset link.
            </Text>
          </VStack>

          {submittedMsg && (
            <Alert status="success" borderRadius="8px" fontSize="13px" flexDirection="column" alignItems="flex-start">
              <HStackFallback msg={submittedMsg} />
              {devResetToken && (
                <Link
                  as={RouterLink}
                  to={`/reset-password?token=${devResetToken}`}
                  mt="8px"
                  fontWeight="700"
                  color="#174B87"
                >
                  Continue to Reset Password &rarr;
                </Link>
              )}
            </Alert>
          )}

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Email Address
            </FormLabel>
            <Input
              type="email"
              h="44px"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormControl>

          <Button type="submit" variant="primaryBlue" h="46px" isLoading={submitting}>
            Send Reset Link
          </Button>

          <Text fontSize="13px" textAlign="center" color="#64748B">
            Remembered your password?{' '}
            <Link as={RouterLink} to="/login" fontWeight="700" color="#174B87">
              Back to Login
            </Link>
          </Text>
        </VStack>
      </Box>
    </Flex>
  );
};

const HStackFallback = ({ msg }) => (
  <Flex align="center" gap="8px">
    <AlertIcon />
    <Text>{msg}</Text>
  </Flex>
);

export default ForgotPassword;

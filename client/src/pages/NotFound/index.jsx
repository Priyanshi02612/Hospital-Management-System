import React from 'react';
import { Box, Button, Container, Flex, Heading, HStack, Icon, Text, VStack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { LuHome, LuCalendarCheck, LuSearchX } from 'react-icons/lu';
import { SEOHead } from '../../components';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Box py={{ base: '60px', md: '96px' }}>
      <SEOHead title="Page Not Found" noindex />
      <Container maxW="640px" px="16px">
        <VStack
          bg="#FFFFFF"
          border="1px solid #E2E8F0"
          borderRadius="12px"
          p={{ base: '32px 20px', md: '48px 36px' }}
          spacing="18px"
          textAlign="center"
        >
          <Flex w="64px" h="64px" borderRadius="full" bg="#EEF4FB" color="#174B87" align="center" justify="center">
            <Icon as={LuSearchX} w="32px" h="32px" />
          </Flex>
          <Text fontSize="13px" fontWeight="800" color="#079BA5" letterSpacing="1.5px" textTransform="uppercase">
            Error 404
          </Text>
          <Heading as="h1" fontSize={{ base: '26px', md: '32px' }} fontWeight="800" color="#102B50">
            Page Not Found
          </Heading>
          <Text fontSize="15px" color="#64748B" lineHeight="1.7">
            The page you are looking for may have been moved or is no longer available. Return to the homepage or book a consultation directly.
          </Text>
          <HStack spacing="12px" pt="6px" flexWrap="wrap" justify="center">
            <Button variant="primaryBlue" leftIcon={<LuHome />} onClick={() => navigate('/')}>
              Go to Home
            </Button>
            <Button variant="outlineBlue" leftIcon={<LuCalendarCheck />} onClick={() => navigate('/appointment')}>
              Book Appointment
            </Button>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
};

export default NotFound;

import React, { useContext } from 'react';
import { Box, Container, Heading, Text, VStack } from '@chakra-ui/react';
import { SEOHead } from '../../components';
import { HospitalContext } from '../../context/HospitalContext';

const PrivacyPolicy = () => {
  const { settings } = useContext(HospitalContext);
  const hospitalName = settings?.hospitalName || 'ZeeCare Medical Center';

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead title="Privacy Policy" description={`Privacy Policy and patient data protection standards at ${hospitalName}.`} />
      <Container maxW="900px" px={{ base: '16px', md: '24px' }}>
        <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p={{ base: '24px', md: '36px' }}>
          <Heading as="h1" fontSize={{ base: '26px', md: '32px' }} fontWeight="800" color="#102B50" mb="8px">
            Privacy Policy
          </Heading>
          <Text fontSize="13px" color="#64748B" mb="24px">
            Last updated: {new Date().getFullYear()} &bull; {hospitalName}
          </Text>

          <VStack align="stretch" spacing="18px" fontSize="15px" color="#172B3D" lineHeight="1.75">
            <Box>
              <Heading as="h2" fontSize="18px" fontWeight="700" color="#174B87" mb="6px">
                1. Information We Collect
              </Heading>
              <Text color="#64748B">
                We collect personal and clinical contact details required to register patient accounts, schedule consultations, process health package bookings, and deliver medical records securely.
              </Text>
            </Box>

            <Box>
              <Heading as="h2" fontSize="18px" fontWeight="700" color="#174B87" mb="6px">
                2. Confidentiality of Medical Records
              </Heading>
              <Text color="#64748B">
                Patient medical records, appointment histories, and diagnostic reports are restricted to authenticated patient accounts and authorized clinical or administrative personnel. We never publish private health data or patient reviews without explicit consent.
              </Text>
            </Box>

            <Box>
              <Heading as="h2" fontSize="18px" fontWeight="700" color="#174B87" mb="6px">
                3. Security &amp; Access Controls
              </Heading>
              <Text color="#64748B">
                All passwords are cryptographically hashed, API requests are validated against role-based access controls, and payment transactions are processed securely via Stripe without storing raw card details on our servers.
              </Text>
            </Box>

            <Box>
              <Heading as="h2" fontSize="18px" fontWeight="700" color="#174B87" mb="6px">
                4. Contact for Privacy Inquiries
              </Heading>
              <Text color="#64748B">
                For data access or deletion requests, please contact our privacy compliance desk at {settings?.email}.
              </Text>
            </Box>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
};

export default PrivacyPolicy;

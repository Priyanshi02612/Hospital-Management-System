import React, { useContext } from 'react';
import { Box, Container, Heading, Text, VStack } from '@chakra-ui/react';
import { SEOHead } from '../../components';
import { HospitalContext } from '../../context/HospitalContext';

const TermsPage = () => {
  const { settings } = useContext(HospitalContext);
  const hospitalName = settings?.hospitalName || 'ZeeCare Medical Center';

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead title="Terms & Conditions" description={`Terms and conditions for using ${hospitalName} online appointment and patient services.`} />
      <Container maxW="900px" px={{ base: '16px', md: '24px' }}>
        <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p={{ base: '24px', md: '36px' }}>
          <Heading as="h1" fontSize={{ base: '26px', md: '32px' }} fontWeight="800" color="#102B50" mb="8px">
            Terms &amp; Conditions
          </Heading>
          <Text fontSize="13px" color="#64748B" mb="24px">
            Effective {new Date().getFullYear()} &bull; {hospitalName}
          </Text>

          <VStack align="stretch" spacing="18px" fontSize="15px" color="#172B3D" lineHeight="1.75">
            <Box>
              <Heading as="h2" fontSize="18px" fontWeight="700" color="#174B87" mb="6px">
                1. Appointment Booking &amp; Cancellations
              </Heading>
              <Text color="#64748B">
                Appointments booked online are subject to specialist availability. Confirmed consultations should be cancelled or rescheduled at least {settings?.cancellationPolicyHours ?? 4} hours prior to the scheduled time slot.
              </Text>
            </Box>

            <Box>
              <Heading as="h2" fontSize="18px" fontWeight="700" color="#174B87" mb="6px">
                2. Medical Emergencies
              </Heading>
              <Text color="#64748B">
                Online appointment booking is intended for non-emergency outpatient consultations. In case of a life-threatening emergency, please call {settings?.emergencyPhone} or visit our 24/7 Emergency Department immediately.
              </Text>
            </Box>

            <Box>
              <Heading as="h2" fontSize="18px" fontWeight="700" color="#174B87" mb="6px">
                3. Payments &amp; Receipts
              </Heading>
              <Text color="#64748B">
                Consultation fees and applicable hospital service charges are displayed transparently prior to checkout. Digital payment receipts are issued to your registered email address upon confirmation.
              </Text>
            </Box>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
};

export default TermsPage;

import React from 'react';
import { Box, Container, Flex, Heading, HStack, Icon, Text, VStack } from '@chakra-ui/react';
import { useSearchParams } from 'react-router-dom';
import { LuCalendarCheck, LuClock, LuShieldCheck } from 'react-icons/lu';
import { AppointmentForm, SectionHeading, SEOHead } from '../../components';

const Appointment = () => {
  const [searchParams] = useSearchParams();
  const preselectedDoctorId = searchParams.get('doctorId') || '';
  const preselectedDepartment = searchParams.get('department') || '';

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="Book an Appointment"
        description="Schedule your specialist consultation online at ZeeCare Medical Center with real-time doctor slot availability."
      />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <SectionHeading
          eyebrow="Online Scheduling"
          title="Book a Doctor Appointment"
          subtitle="Select your department, preferred specialist, date, and open consultation time slot."
        />

        <Flex direction={{ base: 'column', lg: 'row' }} gap="32px" align="flex-start">
          <VStack align="stretch" spacing="16px" flex="0.75" w="100%">
            <Box bg="#174B87" color="#FFFFFF" borderRadius="12px" p="24px">
              <Heading as="h3" fontSize="18px" fontWeight="800" mb="10px">
                How Booking Works
              </Heading>
              <VStack align="stretch" spacing="12px" fontSize="13px" color="#D6E4F5">
                <HStack align="flex-start" spacing="10px">
                  <Icon as={LuCalendarCheck} color="#55CAD2" w="18px" h="18px" mt="2px" flexShrink={0} />
                  <Text>Choose a department to view active specialists and transparent consultation fees.</Text>
                </HStack>
                <HStack align="flex-start" spacing="10px">
                  <Icon as={LuClock} color="#55CAD2" w="18px" h="18px" mt="2px" flexShrink={0} />
                  <Text>Real-time slot checking prevents double-bookings and respects doctor leave schedules.</Text>
                </HStack>
                <HStack align="flex-start" spacing="10px">
                  <Icon as={LuShieldCheck} color="#55CAD2" w="18px" h="18px" mt="2px" flexShrink={0} />
                  <Text>Reschedule or cancel eligible bookings anytime from your Patient Dashboard.</Text>
                </HStack>
              </VStack>
            </Box>
          </VStack>

          <Box flex="1.45" w="100%">
            <AppointmentForm
              preselectedDoctorId={preselectedDoctorId}
              preselectedDepartment={preselectedDepartment}
            />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default Appointment;

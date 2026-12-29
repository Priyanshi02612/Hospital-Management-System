import React, { useEffect, useState } from 'react';
import { Box, Button, Container, Flex, Heading, HStack, Icon, Text } from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LuArrowLeft, LuCalendar } from 'react-icons/lu';
import {
  AppointmentForm,
  DoctorCard,
  ErrorState,
  LoadingSkeleton,
  SEOHead,
} from '../../components';
import { UserService } from '../../services/user.service';

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Supports /doctor/Firstname-Lastname:doctorId or /doctor/:id
  const rawSegment = decodeURIComponent(location.pathname.split('/doctor/')[1] || '');
  const doctorId = rawSegment.includes(':') ? rawSegment.split(':').pop() : rawSegment;

  const [doctor, setDoctor] = useState(null);
  const [fetchingDoctor, setFetchingDoctor] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setFetchingDoctor(true);
        setError('');
        const response = await UserService.getDoctorById(doctorId);
        setDoctor(response.data);
      } catch (err) {
        setError(err?.response?.data?.error || 'Doctor profile could not be loaded.');
      } finally {
        setFetchingDoctor(false);
      }
    };

    if (doctorId) {
      fetchDoctor();
    } else {
      setFetchingDoctor(false);
      setError('Invalid doctor profile link.');
    }
  }, [doctorId]);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title={doctor ? `Dr. ${doctor.firstname} ${doctor.lastname}` : 'Doctor Profile'}
        description={
          doctor
            ? `Book an appointment with Dr. ${doctor.firstname} ${doctor.lastname} (${doctor.doctorDepartment}) at ZeeCare Medical Center.`
            : 'Doctor profile and appointment booking.'
        }
      />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <Button
          variant="ghost"
          color="#174B87"
          leftIcon={<LuArrowLeft />}
          mb="20px"
          onClick={() => navigate('/doctors')}
        >
          Back to Doctors Directory
        </Button>

        {fetchingDoctor ? (
          <LoadingSkeleton count={2} columns={{ base: 1, lg: 2 }} />
        ) : error || !doctor ? (
          <ErrorState title="Doctor Not Found" message={error} onRetry={() => navigate('/doctors')} />
        ) : (
          <Flex direction={{ base: 'column', lg: 'row' }} gap="28px" align="flex-start">
            <Box flex="1" w="100%">
              <DoctorCard doctor={doctor} />

              {doctor.schedule && (
                <Box
                  mt="20px"
                  bg="#FFFFFF"
                  border="1px solid #E2E8F0"
                  borderRadius="12px"
                  p="20px"
                >
                  <HStack spacing="8px" mb="8px" color="#102B50">
                    <Icon as={LuCalendar} color="#079BA5" />
                    <Heading as="h3" fontSize="16px" fontWeight="700">
                      Consultation Schedule
                    </Heading>
                  </HStack>
                  <Text fontSize="14px" color="#64748B">
                    Clinic Hours: {doctor.schedule.startTime} – {doctor.schedule.endTime} &bull; Slot Duration:{' '}
                    {doctor.schedule.slotDurationMinutes} mins
                  </Text>
                </Box>
              )}
            </Box>

            <Box flex="1.15" w="100%">
              <AppointmentForm
                preselectedDoctorId={doctor._id}
                preselectedDepartment={doctor.doctorDepartment}
              />
            </Box>
          </Flex>
        )}
      </Container>
    </Box>
  );
};

export default BookingPage;

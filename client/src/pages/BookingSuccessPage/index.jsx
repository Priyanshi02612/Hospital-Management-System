import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  Spinner,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Tr,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import { LuCheckCircle2 } from 'react-icons/lu';
import bookedImage from '../../assets/booked.png';
import { PaymentService } from '../../services/payment.service';
import { SEOHead } from '../../components';

const readStoredBooking = () => {
  try {
    const raw = localStorage.getItem('appointmentData');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const BookingSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();

  const splitArray = location.search.split(':');
  const appointmentId = splitArray[1];

  const [bookedRecord, setBookedRecord] = useState(readStoredBooking);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        if (location.search.includes('success') && appointmentId) {
          setVerifying(true);
          const response = await PaymentService.updatePaymentStatus(appointmentId, true);

          toast({
            title: 'Appointment booked successfully',
            status: 'success',
            duration: 3000,
            isClosable: true,
          });

          if (response?.data) {
            setBookedRecord(response.data);
            localStorage.setItem('appointmentData', JSON.stringify(response.data));
          }

          if (response?.success) {
            PaymentService.sendMail(response.data).catch(() => {});
          }
          setVerifying(false);
          navigate('/booking', { replace: true });
        } else if (location.search.includes('canceled')) {
          toast({
            title: 'Payment Pending',
            description: 'Your consultation payment was cancelled. You can complete payment from your dashboard.',
            status: 'warning',
            duration: 5000,
            isClosable: true,
          });
          navigate('/dashboard/appointments', { replace: true });
        }
      } catch {
        setVerifying(false);
        toast({
          title: 'Payment verification error',
          description: 'Please check your appointment status in the dashboard.',
          status: 'error',
          duration: 4000,
          isClosable: true,
        });
      }
    };

    verifyPayment();
  }, []);

  if (verifying) {
    return (
      <Flex align="center" justify="center" minH="60vh">
        <Spinner size="xl" color="#174B87" thickness="4px" />
      </Flex>
    );
  }

  return (
    <Box py={{ base: '40px', md: '64px' }}>
      <SEOHead title="Booking Confirmed" noindex />
      <Container maxW="680px" px="16px">
        <VStack
          bg="#FFFFFF"
          border="1px solid #E2E8F0"
          borderRadius="12px"
          p={{ base: '24px', md: '36px' }}
          spacing="20px"
          textAlign="center"
        >
          <Image src={bookedImage} w="96px" alt="Appointment Confirmed" />
          <HStack spacing="8px" color="#16A34A">
            <Icon as={LuCheckCircle2} w="22px" h="22px" />
            <Heading as="h1" fontSize={{ base: '22px', md: '26px' }} fontWeight="800" color="#102B50">
              Appointment Payment Confirmed
            </Heading>
          </HStack>
          <Text fontSize="14px" color="#64748B">
            Your booking receipt has been processed and sent to your registered email address.
          </Text>

          {bookedRecord?.doctor?.firstname && (
            <TableContainer w="100%" border="1px solid #E2E8F0" borderRadius="8px">
              <Table size="sm">
                <Tbody>
                  <Tr>
                    <Th>Doctor</Th>
                    <Td>Dr. {bookedRecord.doctor.firstname} {bookedRecord.doctor.lastname}</Td>
                  </Tr>
                  <Tr>
                    <Th>Date &amp; Time</Th>
                    <Td>
                      {bookedRecord.appointmentDateKey
                        ? moment(bookedRecord.appointmentDateKey, 'YYYY-MM-DD').format('MMM D, YYYY')
                        : moment(bookedRecord.appointmentDate).format('MMM D, YYYY')}
                      {bookedRecord.appointmentTime ? ` at ${bookedRecord.appointmentTime}` : ''}
                    </Td>
                  </Tr>
                  <Tr>
                    <Th>Patient</Th>
                    <Td>{bookedRecord.firstname} {bookedRecord.lastname}</Td>
                  </Tr>
                </Tbody>
              </Table>
            </TableContainer>
          )}

          <HStack spacing="12px">
            <Button
              variant="primaryBlue"
              onClick={() => {
                localStorage.removeItem('appointmentId');
                localStorage.removeItem('appointmentData');
                navigate('/dashboard/appointments');
              }}
            >
              View My Appointments
            </Button>
            <Button
              variant="outlineBlue"
              onClick={() => {
                localStorage.removeItem('appointmentId');
                localStorage.removeItem('appointmentData');
                navigate('/');
              }}
            >
              Return Home
            </Button>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
};

export default BookingSuccessPage;

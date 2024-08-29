import {
  Box,
  Button,
  Flex,
  Image,
  Spinner,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Tr,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import bookedImage from '../../assets/booked.png';
import { useLocation, useNavigate } from 'react-router';
import moment from 'moment';
import { AppointmentContext } from '../../context/AppointmentContext';
import { PaymentService } from '../../services/payment.service';

const BookingSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const splitArray = location.search.split(':');
  const appointmentId = splitArray[1];

  const { appointmentData, setAppointmentData } =
    useContext(AppointmentContext);
    // console.log(appointmentData)

  const [verifying, setVerifying] = useState(false);

  const toast = useToast();

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        if (location.search.includes('success')) {
          setVerifying(true);

          const response = await PaymentService.updatePaymentStatus(
            appointmentId,
            true
          );

          toast({
            title: 'Appointment booked successfully',
            status: 'success',
            duration: 2000,
            isClosable: true,
          });

          setAppointmentData(response.data);
          localStorage.setItem(
            'appointmentData',
            JSON.stringify(response.data)
          );

          if (response.success === true) {
            // Send email with receipt
            await PaymentService.sendMail(response.data);
          }
          setVerifying(false);
          
          navigate('/booking');
        } else if (location.search.includes('canceled')) {
          toast({
            title: 'Attention:',
            description:
              'Your appointment fees are still pending. Kindly make the payment at your earliest convenience.',
            status: 'warning',
            duration: 5000,
            isClosable: true,
          });

          navigate('/my-account');
        }
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to send receipt email.',
          status: 'error',
          duration: 5000,
          isClosable: true,
        });
      }
    };

    verifyPayment();
  }, []);

  return (
    <>
      {verifying ? (
        <Flex
          alignItems='center'
          justifyContent='center'
          h={`calc(${window.innerHeight}px - 382px)`}
        >
          <Spinner
            size='lg'
            borderWidth='4px'
            borderBottomColor='#205ca6'
            borderLeftColor='#205ca6'
          />
        </Flex>
      ) : appointmentData ? (
        <Flex
          flexDir='column'
          alignItems='center'
          justifyContent='center'
          gap='20px'
          p={{ base: '80px 40px', lg: '100px' }}
        >
          <Image src={bookedImage} w={{ base: '80px', lg: '150px' }} />

          <Box>
            <Text
              textAlign='center'
              fontWeight='900'
              fontSize={{ base: '28px', lg: '32px' }}
              color='#205ca6'
            >
              Your appointment booked successfully!
            </Text>

            <Text
              textAlign='center'
              fontSize={{ base: '20px', lg: '24px' }}
              color='#6b6b6b'
            >
              We have sent your booking information to your email address.
            </Text>
          </Box>

          <Button
            borderRadius='20px'
            border='none'
            fontWeight='bold'
            fontSize='20px'
            letterSpacing='2px'
            bg='#282828'
            color='white'
            _hover={{
              bg: 'black',
            }}
            onClick={() => {
              navigate('/');
              localStorage.removeItem('appointmentData');
              localStorage.removeItem('appointmentId');
              localStorage.removeItem('department');
            }}
          >
            Continue
          </Button>

          <TableContainer>
            <Table>
              <Tbody>
                <Tr>
                  <Th>Doctor:</Th>
                  <Td>
                    {` ${appointmentData.doctor.firstname} ${appointmentData.doctor.lastname}`}
                  </Td>
                </Tr>

                <Tr>
                  <Th>Date:</Th>
                  <Td>{moment(appointmentData.appointmentDate).format('L')}</Td>
                </Tr>

                <Tr>
                  <Th>Patient:</Th>
                  <Td>
                    {appointmentData.firstname} {appointmentData.lastname}
                  </Td>
                </Tr>
              </Tbody>
            </Table>
          </TableContainer>
        </Flex>
      ) : null}
    </>
  );
};

export default BookingSuccessPage;

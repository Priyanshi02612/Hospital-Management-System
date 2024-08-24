import React, { useContext, useEffect } from 'react';
import { Box, Flex, Image, Text, useToast } from '@chakra-ui/react';
import signinImage from '../../assets/signin.png';
import { AppointmentForm, Hero } from '../../components';
import { useLocation, useNavigate } from 'react-router';
import { PaymentService } from '../../services/payment.service';
import appointmentImage from '../../assets/services.png';
import { AppointmentContext } from '../../context/AppointmentContext';

const Appointment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const splitArray = location.search.split(':');
  const appointmentId = splitArray[1];

  const { setAppointmentData } = useContext(AppointmentContext);

  const toast = useToast();

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        if (location.search.includes('success')) {
          const response = await PaymentService.updatePaymentStatus(
            appointmentId,
            true
          );

          navigate('/booking');

          if (response.success) {
            // Send email with receipt
            await PaymentService.sendMail(response.data);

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
          }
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
    <Box my='40px' p={{ base: '0px 40px', xl: '0px 100px' }}>
      <Hero
        titleProps={'Schedule Your Appointment | ZeeCare Medical center'}
        urlProps={signinImage}
        imageProps={{
          width: { base: '600px !important', lg: '600px !important' },
        }}
        vectorProps={{
          display: 'none',
        }}
      />

      <Text
        mt='20px'
        p={{ base: '0px 40px', xl: '0px 100px' }}
        fontSize={{ base: '34px', md: '40px' }}
        fontWeight='900'
        color='#7f8d96'
      >
        Appointment
      </Text>

      <Text
        p={{ base: '0px 40px', xl: '0px 100px' }}
        fontSize='20px'
        fontWeight='500'
        color='#7f8d96'
      >
        Add patient details to get appointment.
      </Text>

      <Flex
        gap={{ base: '0px', xl: '50px' }}
        alignItems={{ base: 'normal', xl: 'center' }}
        flexDir={{ base: 'column-reverse', xl: 'row' }}
        mt='20px'
      >
        <Image
          src={appointmentImage}
          className='animated-image'
          width='500px'
          alignSelf='center'
        />

        <AppointmentForm />
      </Flex>
    </Box>
  );
};

export default Appointment;

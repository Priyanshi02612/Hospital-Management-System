import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import signinImage from '../../assets/signin.png';
import { AppointmentForm, Hero } from '../../components';

const Appointment = () => {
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

      <AppointmentForm />
    </Box>
  );
};

export default Appointment;

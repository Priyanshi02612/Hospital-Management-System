import React from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';
import signinImage from '../../assets/signin.png';
import { AppointmentForm, Hero } from '../../components';
import appointmentImage from '../../assets/services.png';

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

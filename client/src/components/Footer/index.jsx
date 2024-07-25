import { Box, Flex, Icon, Image, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import logo from '../../assets/logo.png';
import { MdMail, MdLocalPhone, MdLocationOn } from 'react-icons/md';
import { useNavigate } from 'react-router';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <Box bg='#cccccc '>
      <Box
        display={{ base: 'none', md: 'block', lg: 'none' }}
        p={{ base: '40px 40px 0px', xl: '40px 100px 0px' }}
        alignSelf='center'
      >
        <Image src={logo} w={{ base: '215px', xl: '300px' }} />
      </Box>

      <Flex
        p={{ base: '40px 40px', xl: '40px 100px' }}
        flexDir={{ base: 'column', md: 'row' }}
        justifyContent='space-evenly'
        gap='20px'
      >
        <Box
          alignSelf='center'
          display={{ base: 'block', md: 'none', lg: 'block' }}
        >
          <Image src={logo} w={{ base: '215px', xl: '300px' }} />
        </Box>

        <VStack
          alignItems={{ base: 'center', md: 'normal' }}
          fontSize={{ base: '20px', lg: '24px' }}
        >
          <Text
            fontWeight='700'
            textAlign='center'
            fontSize={{ base: '28px', lg: '32px' }}
          >
            Quick Links
          </Text>

          <Text cursor='pointer' onClick={() => navigate('/')}>
            Home
          </Text>

          <Text cursor='pointer' onClick={() => navigate('/appointment')}>
            Appointment
          </Text>

          <Text cursor='pointer' onClick={() => navigate('/about')}>
            About
          </Text>
        </VStack>

        <VStack
          alignItems={{ base: 'center', md: 'normal' }}
          fontSize={{ base: '20px', lg: '24px' }}
        >
          <Text
            fontWeight='700'
            textAlign='center'
            fontSize={{ base: '28px', lg: '32px' }}
          >
            Hours
          </Text>

          <Text>Mon - Fri: 9:00 - 17:00</Text>

          <Text>Sat: 10:00 - 16:00</Text>

          <Text>Sun: Closed</Text>
        </VStack>

        <VStack
          alignItems={{ base: 'center', md: 'normal' }}
          fontSize={{ base: '20px', lg: '24px' }}
        >
          <Text
            fontWeight='700'
            textAlign='center'
            fontSize={{ base: '28px', lg: '32px' }}
          >
            Contact Us
          </Text>

          <Flex alignItems='center' gap='8px'>
            <Icon as={MdMail} />

            <Text>info@zeecare.com</Text>
          </Flex>

          <Flex alignItems='center' gap='8px'>
            <Icon as={MdLocalPhone} />
            <Text>+91 9876543210</Text>
          </Flex>

          <Flex alignItems='center' gap='8px'>
            <Icon as={MdLocationOn} />

            <Text>Gujarat, India</Text>
          </Flex>
        </VStack>
      </Flex>
    </Box>
  );
};

export default Footer;

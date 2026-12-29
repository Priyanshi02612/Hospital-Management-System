import React from 'react';
import { Flex, Image, Text, Box, Button, HStack, Icon, SimpleGrid } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { FaCalendarCheck, FaUserMd, FaClock, FaHeartbeat } from 'react-icons/fa';
import '../../index.css';

const Hero = ({ titleProps, urlProps, imageProps }) => {
  const navigate = useNavigate();

  return (
    <Flex
      direction={{ base: 'column', lg: 'row' }}
      align="center"
      justify="space-between"
      gap={{ base: '40px', lg: '60px' }}
      py={{ base: '20px', md: '40px' }}
      position="relative"
    >
      <Flex flex="1" direction="column" align={{ base: 'center', lg: 'flex-start' }} textTransform="none">
        <HStack
          spacing="2"
          px="16px"
          py="8px"
          bg="brand.50"
          borderRadius="full"
          border="1px solid"
          borderColor="brand.200"
          mb="20px"
        >
          <Icon as={FaHeartbeat} color="brand.500" />
          <Text fontSize="14px" fontWeight="700" color="brand.700">
            Trusted by 50,000+ Happy Patients
          </Text>
        </HStack>

        <Text
          fontSize={{ base: '32px', md: '42px', xl: '52px' }}
          fontWeight="800"
          lineHeight="1.15"
          letterSpacing="-1px"
          color="darkSlate.900"
          textAlign={{ base: 'center', lg: 'left' }}
          mb="20px"
        >
          {titleProps || 'Welcome to ZeeCare Medical Center | Your Trusted Healthcare Provider'}
        </Text>

        <Text
          fontSize={{ base: '16px', md: '18px' }}
          color="darkSlate.600"
          lineHeight="1.7"
          textAlign={{ base: 'center', lg: 'left' }}
          maxW="600px"
          mb="32px"
        >
          ZeeCare Medical Center is a state-of-the-art facility dedicated to providing comprehensive, compassionate healthcare services. Our world-class specialists deliver personalized treatments tailored to your family&apos;s needs.
        </Text>

        <HStack spacing="4" flexWrap="wrap" justify={{ base: 'center', lg: 'flex-start' }} mb="40px">
          <Button
            variant="gradientBrand"
            size="lg"
            h="54px"
            px="32px"
            fontSize="16px"
            borderRadius="16px"
            leftIcon={<FaCalendarCheck />}
            onClick={() => navigate('/appointment')}
          >
            Book Appointment
          </Button>

          <Button
            variant="glass"
            size="lg"
            h="54px"
            px="32px"
            fontSize="16px"
            borderRadius="16px"
            onClick={() => navigate('/doctors')}
          >
            Meet Our Doctors
          </Button>
        </HStack>

        <SimpleGrid columns={{ base: 2, sm: 3 }} spacing="6" w="100%" pt="20px" borderTop="1px solid" borderColor="darkSlate.200">
          <Box>
            <Text fontSize="28px" fontWeight="800" color="brand.600">
              100+
            </Text>
            <Text fontSize="14px" fontWeight="600" color="darkSlate.500">
              Expert Specialists
            </Text>
          </Box>
          <Box>
            <Text fontSize="28px" fontWeight="800" color="accent.500">
              24/7
            </Text>
            <Text fontSize="14px" fontWeight="600" color="darkSlate.500">
              Emergency Care
            </Text>
          </Box>
          <Box gridColumn={{ base: 'span 2', sm: 'span 1' }}>
            <Text fontSize="28px" fontWeight="800" color="brand.600">
              99.8%
            </Text>
            <Text fontSize="14px" fontWeight="600" color="darkSlate.500">
              Patient Satisfaction
            </Text>
          </Box>
        </SimpleGrid>
      </Flex>

      <Flex
        flex="1"
        align="center"
        justify="center"
        position="relative"
        w="100%"
        maxW={{ base: '350px', md: '480px', lg: '540px' }}
      >
        <Box
          position="absolute"
          w="100%"
          h="100%"
          bgGradient="radial(brand.100, accent.50, transparent)"
          borderRadius="full"
          filter="blur(40px)"
          zIndex="-1"
        />

        <Box position="relative" className="animated-image">
          <Image
            src={urlProps}
            alt="Medical Professional"
            maxW="100%"
            h="auto"
            borderRadius="24px"
            boxShadow="0 20px 40px rgba(0, 0, 0, 0.12)"
            {...imageProps}
          />

          <HStack
            position="absolute"
            bottom="-15px"
            left="-15px"
            bg="white"
            p="14px 20px"
            borderRadius="18px"
            boxShadow="0 10px 30px rgba(0,0,0,0.1)"
            border="1px solid"
            borderColor="darkSlate.100"
            display={{ base: 'none', sm: 'flex' }}
          >
            <Flex w="40px" h="40px" bg="brand.50" borderRadius="12px" align="center" justify="center" color="brand.500">
              <Icon as={FaUserMd} w="20px" h="20px" />
            </Flex>
            <Box>
              <Text fontSize="14px" fontWeight="800" color="darkSlate.800">
                Top Rated Doctors
              </Text>
              <Text fontSize="12px" color="darkSlate.500">
                Verified & Certified
              </Text>
            </Box>
          </HStack>

          <HStack
            position="absolute"
            top="30px"
            right="-15px"
            bg="white"
            p="12px 18px"
            borderRadius="18px"
            boxShadow="0 10px 30px rgba(0,0,0,0.1)"
            border="1px solid"
            borderColor="darkSlate.100"
            display={{ base: 'none', sm: 'flex' }}
          >
            <Flex w="36px" h="36px" bg="accent.50" borderRadius="10px" align="center" justify="center" color="accent.500">
              <Icon as={FaClock} w="18px" h="18px" />
            </Flex>
            <Box>
              <Text fontSize="13px" fontWeight="800" color="darkSlate.800">
                24/7 Support
              </Text>
              <Text fontSize="11px" color="darkSlate.500">
                Immediate Response
              </Text>
            </Box>
          </HStack>
        </Box>
      </Flex>
    </Flex>
  );
};

export default Hero;

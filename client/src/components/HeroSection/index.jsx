import React, { useContext } from 'react';
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  SimpleGrid,
  Skeleton,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import {
  LuCalendarCheck,
  LuShieldCheck,
  LuArrowRight,
  LuAward,
  LuUsers,
  LuStethoscope,
} from 'react-icons/lu';
import heroImage from '../../assets/hero.png';
import { HospitalContext } from '../../context/HospitalContext';

const HeroSection = () => {
  const navigate = useNavigate();
  const { settings, loadingSettings } = useContext(HospitalContext);
  const stats = settings?.stats || {};

  return (
    <Box
      bg="#F5F8FC"
      borderBottom="1px solid #E2E8F0"
      pt={{ base: '32px', md: '48px' }}
      pb={{ base: '36px', md: '56px' }}
      overflow="hidden"
    >
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          align="center"
          justify="space-between"
          gap={{ base: '32px', lg: '48px' }}
        >
          {/* Left Content */}
          <VStack
            align={{ base: 'center', lg: 'flex-start' }}
            textAlign={{ base: 'center', lg: 'left' }}
            spacing="20px"
            flex="1.15"
          >
            <HStack
              spacing="8px"
              px="14px"
              py="6px"
              bg="#FFFFFF"
              border="1px solid #D6E4F5"
              borderRadius="full"
              boxShadow="0 2px 8px rgba(23, 75, 135, 0.06)"
            >
              <Icon as={LuShieldCheck} color="#079BA5" w="16px" h="16px" />
              <Text fontSize="13px" fontWeight="700" color="#174B87">
                {settings?.tagline || 'Trusted Healthcare for Your Family'}
              </Text>
            </HStack>

            <Heading
              as="h1"
              fontSize={{ base: '34px', md: '46px', xl: '54px' }}
              fontWeight="800"
              color="#102B50"
              lineHeight="1.12"
              letterSpacing="-0.8px"
            >
              Your Health,{' '}
              <Box as="span" color="#174B87">
                Our Priority
              </Box>
            </Heading>

            <Text
              fontSize={{ base: '15px', md: '17px' }}
              color="#64748B"
              lineHeight="1.7"
              maxW="560px"
            >
              {settings?.aboutSummary ||
                'ZeeCare Medical Center delivers trusted multi-specialty medical care, advanced diagnostic technology, and experienced physicians dedicated to your family’s lifelong wellbeing.'}
            </Text>

            <HStack spacing="12px" flexWrap="wrap" justify={{ base: 'center', lg: 'flex-start' }} pt="4px">
              <Button
                variant="primaryBlue"
                size="lg"
                h="48px"
                px="26px"
                leftIcon={<LuCalendarCheck />}
                onClick={() => navigate('/appointment')}
              >
                Book Appointment
              </Button>
              <Button
                variant="outlineBlue"
                size="lg"
                h="48px"
                px="24px"
                rightIcon={<LuArrowRight />}
                onClick={() => navigate('/about')}
              >
                Learn More
              </Button>
            </HStack>

            {/* Verified Stats Bar */}
            <SimpleGrid
              columns={{ base: 3 }}
              spacing={{ base: '12px', md: '24px' }}
              w="100%"
              maxW="540px"
              pt="20px"
              mt="8px"
              borderTop="1px solid #E2E8F0"
            >
              <Box>
                <HStack spacing="6px" justify={{ base: 'center', lg: 'flex-start' }} color="#174B87" mb="2px">
                  <Icon as={LuAward} w="16px" h="16px" color="#079BA5" />
                  {loadingSettings ? (
                    <Skeleton h="24px" w="60px" />
                  ) : (
                    <Text fontSize={{ base: '20px', md: '26px' }} fontWeight="800" color="#102B50">
                      {stats.yearsOfExperience ?? settings?.yearsOfExperience ?? '—'}+
                    </Text>
                  )}
                </HStack>
                <Text fontSize="12px" fontWeight="600" color="#64748B">
                  Years of Experience
                </Text>
              </Box>

              <Box>
                <HStack spacing="6px" justify={{ base: 'center', lg: 'flex-start' }} color="#174B87" mb="2px">
                  <Icon as={LuUsers} w="16px" h="16px" color="#079BA5" />
                  {loadingSettings ? (
                    <Skeleton h="24px" w="70px" />
                  ) : (
                    <Text fontSize={{ base: '20px', md: '26px' }} fontWeight="800" color="#102B50">
                      {stats.patientsServedCount
                        ? `${Number(stats.patientsServedCount).toLocaleString()}+`
                        : '—'}
                    </Text>
                  )}
                </HStack>
                <Text fontSize="12px" fontWeight="600" color="#64748B">
                  Patients Served
                </Text>
              </Box>

              <Box>
                <HStack spacing="6px" justify={{ base: 'center', lg: 'flex-start' }} color="#174B87" mb="2px">
                  <Icon as={LuStethoscope} w="16px" h="16px" color="#079BA5" />
                  {loadingSettings ? (
                    <Skeleton h="24px" w="50px" />
                  ) : (
                    <Text fontSize={{ base: '20px', md: '26px' }} fontWeight="800" color="#102B50">
                      {stats.expertDoctors ?? 0}
                    </Text>
                  )}
                </HStack>
                <Text fontSize="12px" fontWeight="600" color="#64748B">
                  Expert Doctors
                </Text>
              </Box>
            </SimpleGrid>
          </VStack>

          {/* Right Doctor Visual */}
          <Flex flex="0.95" justify="center" w="100%">
            <Box
              position="relative"
              bg="#FFFFFF"
              border="1px solid #E2E8F0"
              borderRadius="16px"
              p="16px"
              boxShadow="0 16px 36px rgba(16, 43, 80, 0.08)"
              maxW="480px"
              w="100%"
            >
              <Box
                bg="#EEF4FB"
                borderRadius="12px"
                overflow="hidden"
                display="flex"
                alignItems="flex-end"
                justifyContent="center"
                pt="12px"
              >
                <Image
                  src={heroImage}
                  alt="Senior Medical Specialist at ZeeCare Medical Center"
                  maxH="420px"
                  w="100%"
                  objectFit="contain"
                />
              </Box>

              {settings?.emergency24x7 !== false && (
                <HStack
                  mt="12px"
                  px="14px"
                  py="10px"
                  bg="#F5F8FC"
                  borderRadius="10px"
                  border="1px solid #E2E8F0"
                  justify="space-between"
                >
                  <Box>
                    <Text fontSize="12px" fontWeight="700" color="#102B50">
                      24/7 Emergency &amp; Trauma Care
                    </Text>
                    <Text fontSize="12px" color="#64748B">
                      Immediate medical support &amp; online appointments
                    </Text>
                  </Box>
                  <Box w="10px" h="10px" borderRadius="full" bg="#16A34A" flexShrink={0} />
                </HStack>
              )}
            </Box>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
};

export default HeroSection;

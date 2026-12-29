import React, { useContext } from 'react';
import { Box, Container, Flex, Icon, Link, Text, VStack, HStack } from '@chakra-ui/react';
import { LuClock, LuMail, LuMapPin, LuPhone, LuSiren } from 'react-icons/lu';
import { MessageForm, SectionHeading, SEOHead } from '../../components';
import { HospitalContext } from '../../context/HospitalContext';

const ContactUs = () => {
  const { settings } = useContext(HospitalContext);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="Contact Us"
        description="Reach ZeeCare Medical Center by phone, email, or message for appointments, patient support, and emergency care."
      />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <SectionHeading
          eyebrow="Patient Support"
          title="Contact ZeeCare Medical Center"
          subtitle="Have a question about appointments, health packages, or medical records? Our support desk is ready to assist."
        />

        <Flex direction={{ base: 'column', lg: 'row' }} gap="28px" align="flex-start">
          <VStack align="stretch" spacing="16px" flex="0.85" w="100%">
            <Box bg="#102B50" color="#FFFFFF" borderRadius="12px" p="28px">
              <VStack align="stretch" spacing="20px">
                <HStack align="flex-start" spacing="12px">
                  <Icon as={LuMapPin} color="#55CAD2" w="20px" h="20px" mt="2px" flexShrink={0} />
                  <Box>
                    <Text fontSize="14px" fontWeight="700">Hospital Address</Text>
                    <Text fontSize="13px" color="#CBD5E1" mt="2px">{settings?.address}</Text>
                  </Box>
                </HStack>

                <HStack align="flex-start" spacing="12px">
                  <Icon as={LuPhone} color="#55CAD2" w="20px" h="20px" mt="2px" flexShrink={0} />
                  <Box>
                    <Text fontSize="14px" fontWeight="700">General Reception</Text>
                    <Link href={`tel:${settings?.phone}`} fontSize="13px" color="#CBD5E1">
                      {settings?.phone}
                    </Link>
                  </Box>
                </HStack>

                {settings?.emergency24x7 !== false && (
                  <HStack align="flex-start" spacing="12px">
                    <Icon as={LuSiren} color="#55CAD2" w="20px" h="20px" mt="2px" flexShrink={0} />
                    <Box>
                      <Text fontSize="14px" fontWeight="700">24/7 Emergency Hotline</Text>
                      <Link href={`tel:${settings?.emergencyPhone}`} fontSize="14px" fontWeight="700" color="#55CAD2">
                        {settings?.emergencyPhone}
                      </Link>
                    </Box>
                  </HStack>
                )}

                <HStack align="flex-start" spacing="12px">
                  <Icon as={LuMail} color="#55CAD2" w="20px" h="20px" mt="2px" flexShrink={0} />
                  <Box>
                    <Text fontSize="14px" fontWeight="700">Email</Text>
                    <Link href={`mailto:${settings?.email}`} fontSize="13px" color="#CBD5E1">
                      {settings?.email}
                    </Link>
                  </Box>
                </HStack>

                <HStack align="flex-start" spacing="12px">
                  <Icon as={LuClock} color="#55CAD2" w="20px" h="20px" mt="2px" flexShrink={0} />
                  <Box fontSize="13px" color="#CBD5E1">
                    <Text fontSize="14px" fontWeight="700" color="#FFFFFF" mb="4px">Working Hours</Text>
                    <Text>{settings?.workingHours?.weekdays}</Text>
                    <Text>{settings?.workingHours?.saturday}</Text>
                    <Text color="#55CAD2" fontWeight="600">{settings?.workingHours?.sunday}</Text>
                  </Box>
                </HStack>
              </VStack>
            </Box>
          </VStack>

          <Box flex="1.35" w="100%">
            <MessageForm />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default ContactUs;

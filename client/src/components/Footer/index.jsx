import React, { useContext } from 'react';
import {
  Box,
  Container,
  Divider,
  Flex,
  HStack,
  Icon,
  Image,
  Link,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import {
  LuPhone,
  LuMail,
  LuMapPin,
  LuSiren,
  LuFacebook,
  LuTwitter,
  LuInstagram,
  LuLinkedin,
} from 'react-icons/lu';
import logo from '../../assets/logo.png';
import { HospitalContext } from '../../context/HospitalContext';

const Footer = () => {
  const { settings } = useContext(HospitalContext);

  const linkProps = {
    fontSize: '14px',
    color: '#CBD5E1',
    _hover: { color: '#55CAD2', textDecoration: 'none' },
  };

  return (
    <Box as="footer" bg="#102B50" color="#FFFFFF" pt="56px" pb="28px">
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 5 }} spacing={{ base: '28px', lg: '24px' }} mb="44px">
          {/* Hospital Info */}
          <VStack align="flex-start" spacing="14px" gridColumn={{ lg: 'span 1' }}>
            <HStack spacing="10px">
              <Image src={logo} alt={settings?.hospitalName || 'ZeeCare'} h="38px" objectFit="contain" />
              <Box>
                <Text fontSize="18px" fontWeight="800" color="#FFFFFF" lineHeight="1.1">
                  {settings?.shortName || 'ZeeCare'}
                </Text>
                <Text fontSize="10px" fontWeight="700" color="#55CAD2" letterSpacing="1px" textTransform="uppercase">
                  Medical Center
                </Text>
              </Box>
            </HStack>

            <Text fontSize="13px" color="#CBD5E1" lineHeight="1.7">
              Providing evidence-based, compassionate multi-specialty healthcare with experienced specialists and modern clinical facilities.
            </Text>

            {settings?.emergency24x7 !== false && (
              <HStack bg="rgba(7, 155, 165, 0.16)" border="1px solid rgba(7, 155, 165, 0.45)" px="12px" py="8px" borderRadius="8px" w="100%">
                <Icon as={LuSiren} color="#55CAD2" w="18px" h="18px" />
                <Box>
                  <Text fontSize="11px" color="#CBD5E1">24/7 Emergency Helpline</Text>
                  <Text fontSize="14px" fontWeight="700" color="#FFFFFF">{settings?.emergencyPhone}</Text>
                </Box>
              </HStack>
            )}
          </VStack>

          {/* Quick Links */}
          <VStack align="flex-start" spacing="10px">
            <Text fontSize="15px" fontWeight="700" color="#FFFFFF" mb="4px">
              Quick Links
            </Text>
            <Link as={RouterLink} to="/" {...linkProps}>Home</Link>
            <Link as={RouterLink} to="/about" {...linkProps}>About Us</Link>
            <Link as={RouterLink} to="/doctors" {...linkProps}>Our Doctors</Link>
            <Link as={RouterLink} to="/departments" {...linkProps}>Departments</Link>
            <Link as={RouterLink} to="/blog" {...linkProps}>Health Blog</Link>
          </VStack>

          {/* Medical Services */}
          <VStack align="flex-start" spacing="10px">
            <Text fontSize="15px" fontWeight="700" color="#FFFFFF" mb="4px">
              Medical Services
            </Text>
            <Link as={RouterLink} to="/services/cardiology-heart-care" {...linkProps}>Cardiology</Link>
            <Link as={RouterLink} to="/services/neurology-brain-health" {...linkProps}>Neurology</Link>
            <Link as={RouterLink} to="/services/orthopedics-joint-care" {...linkProps}>Orthopedics</Link>
            <Link as={RouterLink} to="/services/pediatrics-child-care" {...linkProps}>Pediatrics</Link>
            <Link as={RouterLink} to="/services" {...linkProps}>View All Services</Link>
          </VStack>

          {/* Patient Support */}
          <VStack align="flex-start" spacing="10px">
            <Text fontSize="15px" fontWeight="700" color="#FFFFFF" mb="4px">
              Patient Support
            </Text>
            <Link as={RouterLink} to="/appointment" {...linkProps}>Book Appointment</Link>
            <Link as={RouterLink} to="/packages" {...linkProps}>Health Packages</Link>
            <Link as={RouterLink} to="/dashboard" {...linkProps}>Patient Portal</Link>
            <Link as={RouterLink} to="/faq" {...linkProps}>FAQs</Link>
            <Link as={RouterLink} to="/contact" {...linkProps}>Contact Us</Link>
          </VStack>

          {/* Contact Info */}
          <VStack align="flex-start" spacing="12px">
            <Text fontSize="15px" fontWeight="700" color="#FFFFFF" mb="4px">
              Contact Information
            </Text>
            <HStack align="flex-start" spacing="8px" fontSize="13px" color="#CBD5E1">
              <Icon as={LuMapPin} color="#55CAD2" w="16px" h="16px" mt="2px" flexShrink={0} />
              <Text>{settings?.address}</Text>
            </HStack>
            <HStack spacing="8px" fontSize="13px" color="#CBD5E1">
              <Icon as={LuPhone} color="#55CAD2" w="15px" h="15px" flexShrink={0} />
              <Link href={`tel:${settings?.phone}`} _hover={{ color: '#FFFFFF' }}>{settings?.phone}</Link>
            </HStack>
            <HStack spacing="8px" fontSize="13px" color="#CBD5E1">
              <Icon as={LuMail} color="#55CAD2" w="15px" h="15px" flexShrink={0} />
              <Link href={`mailto:${settings?.email}`} _hover={{ color: '#FFFFFF' }}>{settings?.email}</Link>
            </HStack>

            <HStack spacing="12px" pt="4px">
              {settings?.socialLinks?.facebook && (
                <Link href={settings.socialLinks.facebook} isExternal aria-label="Facebook" color="#CBD5E1" _hover={{ color: '#55CAD2' }}>
                  <Icon as={LuFacebook} w="17px" h="17px" />
                </Link>
              )}
              {settings?.socialLinks?.twitter && (
                <Link href={settings.socialLinks.twitter} isExternal aria-label="Twitter" color="#CBD5E1" _hover={{ color: '#55CAD2' }}>
                  <Icon as={LuTwitter} w="17px" h="17px" />
                </Link>
              )}
              {settings?.socialLinks?.instagram && (
                <Link href={settings.socialLinks.instagram} isExternal aria-label="Instagram" color="#CBD5E1" _hover={{ color: '#55CAD2' }}>
                  <Icon as={LuInstagram} w="17px" h="17px" />
                </Link>
              )}
              {settings?.socialLinks?.linkedin && (
                <Link href={settings.socialLinks.linkedin} isExternal aria-label="LinkedIn" color="#CBD5E1" _hover={{ color: '#55CAD2' }}>
                  <Icon as={LuLinkedin} w="17px" h="17px" />
                </Link>
              )}
            </HStack>
          </VStack>
        </SimpleGrid>

        <Divider borderColor="rgba(255,255,255,0.12)" mb="20px" />

        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align="center"
          gap="12px"
          fontSize="13px"
          color="#94A3B8"
        >
          <Text>
            &copy; {new Date().getFullYear()} {settings?.hospitalName || 'ZeeCare Medical Center'}. All rights reserved.
          </Text>
          <HStack spacing="20px">
            <Link as={RouterLink} to="/privacy-policy" color="#CBD5E1" _hover={{ color: '#FFFFFF' }}>
              Privacy Policy
            </Link>
            <Link as={RouterLink} to="/terms" color="#CBD5E1" _hover={{ color: '#FFFFFF' }}>
              Terms &amp; Conditions
            </Link>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default Footer;

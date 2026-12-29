import React, { useContext } from 'react';
import { Box, Container, Flex, HStack, Icon, Link, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import {
  LuPhone,
  LuMail,
  LuSiren,
  LuFacebook,
  LuTwitter,
  LuInstagram,
  LuLinkedin,
} from 'react-icons/lu';
import { HospitalContext } from '../../context/HospitalContext';

const TopBar = () => {
  const { settings } = useContext(HospitalContext);

  return (
    <Box bg="#102B50" color="#FFFFFF" fontSize="12px" borderBottom="1px solid rgba(255,255,255,0.1)">
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }} py="8px">
        <Flex
          justify="space-between"
          align="center"
          flexWrap="wrap"
          gap="8px"
        >
          <HStack spacing={{ base: '12px', md: '20px' }} flexWrap="wrap">
            {settings?.emergency24x7 !== false && (
              <HStack spacing="6px" color="#55CAD2" fontWeight="600">
                <Icon as={LuSiren} w="14px" h="14px" />
                <Text>
                  Emergency: <Link href={`tel:${settings?.emergencyPhone}`} color="#FFFFFF" _hover={{ textDecoration: 'underline' }}>{settings?.emergencyPhone}</Link>
                </Text>
              </HStack>
            )}
            <HStack spacing="6px" display={{ base: 'none', sm: 'flex' }}>
              <Icon as={LuPhone} w="13px" h="13px" color="#94E1E6" />
              <Link href={`tel:${settings?.phone}`} color="#E2E8F0" _hover={{ color: '#FFFFFF' }}>
                {settings?.phone}
              </Link>
            </HStack>
            <HStack spacing="6px" display={{ base: 'none', md: 'flex' }}>
              <Icon as={LuMail} w="13px" h="13px" color="#94E1E6" />
              <Link href={`mailto:${settings?.email}`} color="#E2E8F0" _hover={{ color: '#FFFFFF' }}>
                {settings?.email}
              </Link>
            </HStack>
          </HStack>

          <HStack spacing={{ base: '12px', md: '18px' }} display={{ base: 'none', lg: 'flex' }}>
            <Link as={RouterLink} to="/#insurance" color="#E2E8F0" _hover={{ color: '#FFFFFF' }}>
              Insurance
            </Link>
            <Link as={RouterLink} to="/about#careers" color="#E2E8F0" _hover={{ color: '#FFFFFF' }}>
              Careers
            </Link>
            <Link as={RouterLink} to="/faq" color="#E2E8F0" _hover={{ color: '#FFFFFF' }}>
              FAQ
            </Link>
            <Link as={RouterLink} to="/contact" color="#E2E8F0" _hover={{ color: '#FFFFFF' }}>
              Contact
            </Link>

            <HStack spacing="10px" pl="10px" borderLeft="1px solid rgba(255,255,255,0.2)">
              {settings?.socialLinks?.facebook && (
                <Link href={settings.socialLinks.facebook} isExternal aria-label="Facebook" color="#CBD5E1" _hover={{ color: '#FFFFFF' }}>
                  <Icon as={LuFacebook} w="14px" h="14px" />
                </Link>
              )}
              {settings?.socialLinks?.twitter && (
                <Link href={settings.socialLinks.twitter} isExternal aria-label="Twitter" color="#CBD5E1" _hover={{ color: '#FFFFFF' }}>
                  <Icon as={LuTwitter} w="14px" h="14px" />
                </Link>
              )}
              {settings?.socialLinks?.instagram && (
                <Link href={settings.socialLinks.instagram} isExternal aria-label="Instagram" color="#CBD5E1" _hover={{ color: '#FFFFFF' }}>
                  <Icon as={LuInstagram} w="14px" h="14px" />
                </Link>
              )}
              {settings?.socialLinks?.linkedin && (
                <Link href={settings.socialLinks.linkedin} isExternal aria-label="LinkedIn" color="#CBD5E1" _hover={{ color: '#FFFFFF' }}>
                  <Icon as={LuLinkedin} w="14px" h="14px" />
                </Link>
              )}
            </HStack>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default TopBar;

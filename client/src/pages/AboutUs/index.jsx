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
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import {
  LuAward,
  LuBuilding2,
  LuCalendarCheck,
  LuHeartHandshake,
  LuMicroscope,
  LuShieldCheck,
  LuStethoscope,
} from 'react-icons/lu';
import aboutImage from '../../assets/about.png';
import whoweareImage from '../../assets/whoweare.png';
import { SectionHeading, SEOHead } from '../../components';
import { HospitalContext } from '../../context/HospitalContext';

const AboutUs = () => {
  const navigate = useNavigate();
  const { settings } = useContext(HospitalContext);
  const stats = settings?.stats || {};

  const pillars = [
    {
      icon: LuHeartHandshake,
      title: 'Compassionate Care',
      desc: 'Every patient is treated with dignity, clear communication, and personalized clinical attention.',
    },
    {
      icon: LuMicroscope,
      title: 'Modern Diagnostics',
      desc: 'High-precision imaging, automated pathology labs, and digital reporting under one roof.',
    },
    {
      icon: LuStethoscope,
      title: 'Multidisciplinary Team',
      desc: 'Board-certified specialists collaborating across cardiology, neurology, orthopedics, and pediatrics.',
    },
    {
      icon: LuShieldCheck,
      title: 'Safety & Hygiene',
      desc: 'Strict infection-control protocols, accredited clinical governance, and transparent billing.',
    },
  ];

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="About Us"
        description="Learn about ZeeCare Medical Center's mission, clinical infrastructure, medical leadership, and commitment to patient safety."
      />

      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <Flex direction={{ base: 'column', lg: 'row' }} align="center" gap={{ base: '28px', lg: '48px' }} mb="56px">
          <VStack align="flex-start" spacing="16px" flex="1">
            <Text fontSize="12px" fontWeight="700" textTransform="uppercase" letterSpacing="1.2px" color="#079BA5">
              About {settings?.hospitalName || 'ZeeCare Medical Center'}
            </Text>
            <Heading as="h1" fontSize={{ base: '30px', md: '42px' }} fontWeight="800" color="#102B50" lineHeight="1.18">
              {settings?.aboutHeading || 'Comprehensive Clinical Excellence Under One Roof'}
            </Heading>
            <Text fontSize="15px" color="#64748B" lineHeight="1.75">
              {settings?.aboutSummary}
            </Text>
            <HStack spacing="12px" pt="6px">
              <Button variant="primaryBlue" leftIcon={<LuCalendarCheck />} onClick={() => navigate('/appointment')}>
                Book Appointment
              </Button>
              <Button variant="outlineBlue" onClick={() => navigate('/doctors')}>
                Meet Our Doctors
              </Button>
            </HStack>
          </VStack>

          <Box flex="1" w="100%" bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="12px">
            <Image src={aboutImage} alt="ZeeCare Medical Center" w="100%" maxH="380px" objectFit="cover" borderRadius="8px" />
          </Box>
        </Flex>

        {/* Mission & Vision */}
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="24px" mb="56px">
          <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderTop="4px solid #174B87" borderRadius="12px" p="28px">
            <Heading as="h2" fontSize="20px" fontWeight="800" color="#102B50" mb="10px">
              Our Mission
            </Heading>
            <Text fontSize="15px" color="#64748B" lineHeight="1.7">
              {settings?.mission}
            </Text>
          </Box>

          <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderTop="4px solid #079BA5" borderRadius="12px" p="28px">
            <Heading as="h2" fontSize="20px" fontWeight="800" color="#102B50" mb="10px">
              Our Vision
            </Heading>
            <Text fontSize="15px" color="#64748B" lineHeight="1.7">
              {settings?.vision}
            </Text>
          </Box>
        </SimpleGrid>

        {/* Core Pillars */}
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Clinical Standards & Infrastructure"
          subtitle="Built around patient safety, rapid diagnostics, and coordinated specialist care."
          align="center"
        />

        <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing="20px" mb="56px">
          {pillars.map((p) => (
            <Box key={p.title} bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="24px">
              <Flex w="44px" h="44px" borderRadius="10px" bg="#EEF4FB" color="#174B87" align="center" justify="center" mb="14px">
                <Icon as={p.icon} w="22px" h="22px" />
              </Flex>
              <Heading as="h3" fontSize="17px" fontWeight="700" color="#172B3D" mb="6px">
                {p.title}
              </Heading>
              <Text fontSize="14px" color="#64748B" lineHeight="1.6">
                {p.desc}
              </Text>
            </Box>
          ))}
        </SimpleGrid>

        {/* Verified Stats & Careers */}
        <Flex
          id="careers"
          direction={{ base: 'column', lg: 'row' }}
          bg="#102B50"
          color="#FFFFFF"
          borderRadius="12px"
          p={{ base: '24px', md: '40px' }}
          align="center"
          gap="32px"
        >
          <Box flex="1">
            <HStack spacing="8px" color="#55CAD2" mb="8px">
              <Icon as={LuBuilding2} />
              <Text fontSize="12px" fontWeight="700" textTransform="uppercase" letterSpacing="1px">
                Careers at ZeeCare
              </Text>
            </HStack>
            <Heading as="h2" fontSize={{ base: '24px', md: '30px' }} fontWeight="800" mb="12px">
              Join Our Medical &amp; Care Team
            </Heading>
            <Text fontSize="14px" color="#CBD5E1" lineHeight="1.7" mb="20px">
              We welcome dedicated physicians, nurses, lab technologists, and healthcare coordinators. Send your CV to{' '}
              <Box as="span" fontWeight="700" color="#FFFFFF">
                {settings?.careersEmail || settings?.email}
              </Box>{' '}
              or reach out through our contact desk.
            </Text>
            <HStack spacing="12px" flexWrap="wrap">
              <Button variant="secondaryTeal" onClick={() => navigate('/contact')}>
                Contact HR Desk
              </Button>
              <HStack spacing="6px" fontSize="13px" color="#CBD5E1">
                <Icon as={LuAward} color="#55CAD2" />
                <Text>{stats.expertDoctors ?? 0} Active Specialists &bull; {settings?.yearsOfExperience ?? 18}+ Years Serving Families</Text>
              </HStack>
            </HStack>
          </Box>
          <Box flex="0.7" display={{ base: 'none', lg: 'block' }}>
            <Image src={whoweareImage} alt="ZeeCare Medical Team" borderRadius="10px" maxH="240px" mx="auto" />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default AboutUs;

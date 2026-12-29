import React, { useContext, useEffect, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  Input,
  Link,
  List,
  ListItem,
  SimpleGrid,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import {
  LuSiren,
  LuArrowRight,
  LuBuilding2,
  LuCalendarCheck,
  LuCheckCircle2,
  LuClock,
  LuExternalLink,
  LuMail,
  LuMapPin,
  LuPhone,
  LuShieldCheck,
  LuStethoscope,
} from 'react-icons/lu';
import aboutImage from '../../assets/about.png';
import {
  AppointmentForm,
  ArticleCard,
  EmptyState,
  FAQAccordion,
  FeaturedDoctorCard,
  HealthPackageCard,
  HeroSection,
  LoadingSkeleton,
  SectionHeading,
  SEOHead,
  ServiceCard,
  TestimonialCard,
} from '../../components';
import { ContentService } from '../../services/content.service';
import { PackageService } from '../../services/package.service';
import { UserService } from '../../services/user.service';
import { HospitalContext } from '../../context/HospitalContext';
import { getErrorMessage } from '../../services/api';

const Home = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { settings } = useContext(HospitalContext);

  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [packages, setPackages] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [articles, setArticles] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(true);
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    let active = true;
    const loadHomepageData = async () => {
      try {
        setLoading(true);
        const [srvRes, docRes, pkgRes, testRes, artRes, faqRes, insRes] = await Promise.allSettled([
          ContentService.getServices(),
          UserService.getAllDoctors({ limit: 4, sort: 'experience_desc' }),
          PackageService.getPackages(),
          ContentService.getTestimonials(),
          ContentService.getArticles({ limit: 3 }),
          ContentService.getFaqs(),
          ContentService.getInsurancePartners(),
        ]);

        if (!active) return;
        if (srvRes.status === 'fulfilled') setServices(srvRes.value?.data || []);
        if (docRes.status === 'fulfilled') setDoctors(docRes.value?.data || []);
        if (pkgRes.status === 'fulfilled') setPackages(pkgRes.value?.data || []);
        if (testRes.status === 'fulfilled') setTestimonials(testRes.value?.data || []);
        if (artRes.status === 'fulfilled') setArticles(artRes.value?.data || []);
        if (faqRes.status === 'fulfilled') setFaqs((faqRes.value?.data || []).slice(0, 6));
        if (insRes.status === 'fulfilled') setPartners(insRes.value?.data || []);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadHomepageData();
    return () => {
      active = false;
    };
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/^\S+@\S+\.\S+$/.test(newsletterEmail)) {
      return toast({
        title: 'Please enter a valid email address.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }
    if (!newsletterConsent) {
      return toast({
        title: 'Please agree to receive health updates.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }

    try {
      setSubscribing(true);
      const res = await ContentService.subscribeNewsletter(newsletterEmail, newsletterConsent);
      toast({
        title: res.message || 'Subscribed successfully!',
        status: 'success',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
      setNewsletterEmail('');
    } catch (error) {
      toast({
        title: getErrorMessage(error, 'Subscription failed.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setSubscribing(false);
    }
  };

  const hospitalStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Hospital',
    name: settings?.hospitalName || 'ZeeCare Medical Center',
    telephone: settings?.phone,
    email: settings?.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings?.address,
    },
  };

  return (
    <Box>
      <SEOHead
        title="Trusted Healthcare for Your Family"
        description="ZeeCare Medical Center provides multi-specialty consultations, online appointment booking, health packages, and 24/7 emergency care."
        structuredData={hospitalStructuredData}
      />

      {/* C. Hero Section */}
      <HeroSection />

      {/* D. Medical Services */}
      <Box as="section" py={{ base: '48px', md: '64px' }} bg="#FFFFFF">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <SectionHeading
            eyebrow="Clinical Specialties"
            title="Our Medical Services"
            subtitle="Explore comprehensive diagnostic and clinical care delivered by dedicated specialist teams."
            actionLabel="View All Services"
            onAction={() => navigate('/services')}
          />

          {loading ? (
            <LoadingSkeleton count={4} columns={{ base: 1, sm: 2, lg: 4 }} />
          ) : services.length === 0 ? (
            <EmptyState
              icon={LuStethoscope}
              title="No Services Listed"
              description="Medical service listings are currently being updated."
            />
          ) : (
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing="20px">
              {services.slice(0, 8).map((service) => (
                <ServiceCard key={service._id || service.slug} service={service} />
              ))}
            </SimpleGrid>
          )}
        </Container>
      </Box>

      {/* E. About Our Hospital */}
      <Box as="section" py={{ base: '48px', md: '68px' }} bg="#F5F8FC" borderY="1px solid #E2E8F0">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <Flex
            direction={{ base: 'column', lg: 'row' }}
            align="center"
            gap={{ base: '32px', lg: '52px' }}
          >
            <VStack align="flex-start" spacing="18px" flex="1">
              <Text fontSize="12px" fontWeight="700" textTransform="uppercase" letterSpacing="1.2px" color="#079BA5">
                About Our Hospital
              </Text>
              <Heading as="h2" fontSize={{ base: '26px', md: '34px' }} fontWeight="800" color="#102B50" lineHeight="1.2">
                {settings?.aboutHeading || 'Comprehensive Clinical Excellence Under One Roof'}
              </Heading>
              <Text fontSize="15px" color="#64748B" lineHeight="1.75">
                {settings?.aboutSummary}
              </Text>

              {settings?.mission && (
                <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderLeft="4px solid #174B87" p="14px 16px" borderRadius="8px" w="100%">
                  <Text fontSize="12px" fontWeight="700" color="#174B87" textTransform="uppercase" mb="4px">
                    Our Mission &amp; Values
                  </Text>
                  <Text fontSize="14px" color="#172B3D" lineHeight="1.6">
                    {settings.mission}
                  </Text>
                </Box>
              )}

              <List spacing="10px" pt="4px">
                {(
                  settings?.infrastructureHighlights || [
                    'Modern multi-specialty clinical infrastructure',
                    'Advanced diagnostic & imaging equipment',
                    'Experienced board-certified medical professionals',
                    'Round-the-clock emergency & critical care services',
                  ]
                ).map((item, idx) => (
                  <ListItem key={idx} display="flex" alignItems="center" gap="10px" fontSize="14px" fontWeight="600" color="#172B3D">
                    <Icon as={LuCheckCircle2} color="#079BA5" w="18px" h="18px" flexShrink={0} />
                    <Text>{item}</Text>
                  </ListItem>
                ))}
              </List>

              <Button
                variant="primaryBlue"
                size="md"
                mt="6px"
                rightIcon={<LuArrowRight />}
                onClick={() => navigate('/about')}
              >
                Learn More About Us
              </Button>
            </VStack>

            <Box flex="1" w="100%">
              <Box
                bg="#FFFFFF"
                border="1px solid #E2E8F0"
                borderRadius="12px"
                p="12px"
                boxShadow="0 10px 28px rgba(16, 43, 80, 0.08)"
              >
                <Image
                  src={aboutImage}
                  alt="ZeeCare Medical Center Facility"
                  w="100%"
                  maxH="440px"
                  objectFit="cover"
                  borderRadius="8px"
                />
              </Box>
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* F. Meet Our Doctors */}
      <Box as="section" py={{ base: '48px', md: '64px' }} bg="#FFFFFF">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <SectionHeading
            eyebrow="Medical Specialists"
            title="Meet Our Doctors"
            subtitle="Consult with verified, experienced physicians committed to personalized patient care."
            actionLabel="View All Doctors"
            onAction={() => navigate('/doctors')}
          />

          {loading ? (
            <LoadingSkeleton count={4} columns={{ base: 1, sm: 2, lg: 4 }} />
          ) : doctors.length === 0 ? (
            <EmptyState
              icon={LuStethoscope}
              title="No Active Doctors Available"
              description="Please check back shortly or contact our appointment desk for physician availability."
              actionLabel="Contact Support"
              onAction={() => navigate('/contact')}
            />
          ) : (
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing="20px">
              {doctors.slice(0, 4).map((doctor) => (
                <FeaturedDoctorCard key={doctor._id} doctor={doctor} />
              ))}
            </SimpleGrid>
          )}
        </Container>
      </Box>

      {/* G. Quick Action Cards */}
      <Box as="section" py={{ base: '24px', md: '32px' }} bg="#F5F8FC">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <SimpleGrid columns={{ base: 1, md: settings?.emergency24x7 !== false ? 3 : 2 }} spacing="20px">
            <Box
              bg="#174B87"
              color="#FFFFFF"
              borderRadius="12px"
              p="24px"
              display="flex"
              flexDirection="column"
              justifyContent="space-between"
              gap="16px"
            >
              <HStack spacing="12px">
                <Flex w="44px" h="44px" borderRadius="10px" bg="rgba(255,255,255,0.14)" align="center" justify="center">
                  <Icon as={LuBuilding2} w="22px" h="22px" />
                </Flex>
                <Box>
                  <Text fontSize="18px" fontWeight="800">Departments &amp; Specialties</Text>
                  <Text fontSize="13px" color="#D6E4F5">Explore specialized medical centers</Text>
                </Box>
              </HStack>
              <Button
                alignSelf="flex-start"
                size="sm"
                bg="#FFFFFF"
                color="#174B87"
                _hover={{ bg: '#EEF4FB' }}
                rightIcon={<LuArrowRight />}
                onClick={() => navigate('/departments')}
              >
                Explore Departments
              </Button>
            </Box>

            {settings?.emergency24x7 !== false && (
              <Box
                bg="#079BA5"
                color="#FFFFFF"
                borderRadius="12px"
                p="24px"
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
                gap="16px"
              >
                <HStack spacing="12px">
                  <Flex w="44px" h="44px" borderRadius="10px" bg="rgba(255,255,255,0.18)" align="center" justify="center">
                    <Icon as={LuSiren} w="22px" h="22px" />
                  </Flex>
                  <Box>
                    <Text fontSize="18px" fontWeight="800">24/7 Emergency Care</Text>
                    <Text fontSize="13px" color="#E9F9FA">Immediate trauma &amp; ambulance line</Text>
                  </Box>
                </HStack>
                <Button
                  as="a"
                  href={`tel:${settings?.emergencyPhone}`}
                  alignSelf="flex-start"
                  size="sm"
                  bg="#FFFFFF"
                  color="#05686F"
                  _hover={{ bg: '#E9F9FA' }}
                  leftIcon={<LuPhone size={14} />}
                >
                  Call {settings?.emergencyPhone}
                </Button>
              </Box>
            )}

            <Box
              bg="#FFFFFF"
              color="#172B3D"
              border="1px solid #E2E8F0"
              borderRadius="12px"
              p="24px"
              display="flex"
              flexDirection="column"
              justifyContent="space-between"
              gap="16px"
            >
              <HStack spacing="12px">
                <Flex w="44px" h="44px" borderRadius="10px" bg="#EEF4FB" color="#174B87" align="center" justify="center">
                  <Icon as={LuCalendarCheck} w="22px" h="22px" />
                </Flex>
                <Box>
                  <Text fontSize="18px" fontWeight="800" color="#102B50">Book an Appointment</Text>
                  <Text fontSize="13px" color="#64748B">Choose your doctor &amp; live time slot</Text>
                </Box>
              </HStack>
              <Button
                alignSelf="flex-start"
                size="sm"
                variant="primaryBlue"
                rightIcon={<LuArrowRight />}
                onClick={() => navigate('/appointment')}
              >
                Schedule Now
              </Button>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* H. Appointment Booking Section */}
      <Box as="section" id="book-appointment" py={{ base: '48px', md: '64px' }} bg="#FFFFFF">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <Flex direction={{ base: 'column', lg: 'row' }} gap={{ base: '28px', lg: '44px' }} align="flex-start">
            <VStack align="flex-start" spacing="16px" flex="0.85">
              <Text fontSize="12px" fontWeight="700" textTransform="uppercase" letterSpacing="1.2px" color="#079BA5">
                Online Booking
              </Text>
              <Heading as="h2" fontSize={{ base: '26px', md: '34px' }} fontWeight="800" color="#102B50" lineHeight="1.2">
                Book Your Consultation Online
              </Heading>
              <Text fontSize="15px" color="#64748B" lineHeight="1.7">
                Select a medical department to filter available specialists, choose your preferred date, and reserve an open time slot with instant confirmation.
              </Text>

              <VStack align="stretch" spacing="12px" w="100%" pt="8px">
                {[
                  { title: '1. Select Department & Specialist', desc: 'Browse doctors verified by clinical specialty.' },
                  { title: '2. Pick Live Available Slot', desc: 'Unavailable or booked slots are automatically blocked.' },
                  { title: '3. Manage Anytime', desc: 'Reschedule, cancel, or download receipts from your Patient Portal.' },
                ].map((step) => (
                  <Box key={step.title} p="14px 16px" bg="#F5F8FC" border="1px solid #E2E8F0" borderRadius="10px">
                    <Text fontSize="14px" fontWeight="700" color="#174B87">{step.title}</Text>
                    <Text fontSize="13px" color="#64748B">{step.desc}</Text>
                  </Box>
                ))}
              </VStack>
            </VStack>

            <Box flex="1.35" w="100%">
              <AppointmentForm />
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* I. Health Packages */}
      <Box as="section" py={{ base: '48px', md: '64px' }} bg="#F5F8FC" borderY="1px solid #E2E8F0">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <SectionHeading
            eyebrow="Preventive Care"
            title="Health Checkup Packages"
            subtitle="Comprehensive preventive diagnostic packages designed for individuals, working adults, and seniors."
            actionLabel="All Health Packages"
            onAction={() => navigate('/packages')}
          />

          {loading ? (
            <LoadingSkeleton count={3} columns={{ base: 1, md: 3 }} />
          ) : packages.length === 0 ? (
            <EmptyState title="No Health Packages Available" description="Health checkup packages will be published soon." />
          ) : (
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing="24px">
              {packages.slice(0, 3).map((pkg) => (
                <HealthPackageCard key={pkg._id || pkg.slug} pkg={pkg} />
              ))}
            </SimpleGrid>
          )}
        </Container>
      </Box>

      {/* J. Patient Testimonials */}
      <Box as="section" py={{ base: '48px', md: '64px' }} bg="#FFFFFF">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <SectionHeading
            eyebrow="Patient Stories"
            title="What Our Patients Say"
            subtitle="Verified patient feedback shared with consent."
            align="center"
          />

          {loading ? (
            <LoadingSkeleton count={3} columns={{ base: 1, md: 3 }} />
          ) : testimonials.length === 0 ? (
            <EmptyState title="No Testimonials Yet" description="Approved patient reviews will appear here." />
          ) : (
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing="24px">
              {testimonials.slice(0, 3).map((t) => (
                <TestimonialCard key={t._id} testimonial={t} />
              ))}
            </SimpleGrid>
          )}
        </Container>
      </Box>

      {/* K. Latest Health Articles */}
      <Box as="section" py={{ base: '48px', md: '64px' }} bg="#F5F8FC" borderY="1px solid #E2E8F0">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <SectionHeading
            eyebrow="Health Education"
            title="Latest Health Articles"
            subtitle="Practical wellness guides, preventive care checklists, and specialist insights."
            actionLabel="Read All Articles"
            onAction={() => navigate('/blog')}
          />

          {loading ? (
            <LoadingSkeleton count={3} columns={{ base: 1, md: 3 }} />
          ) : articles.length === 0 ? (
            <EmptyState title="No Published Articles" description="Health articles will be published soon." />
          ) : (
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing="24px">
              {articles.slice(0, 3).map((article) => (
                <ArticleCard key={article._id || article.slug} article={article} />
              ))}
            </SimpleGrid>
          )}
        </Container>
      </Box>

      {/* L. Frequently Asked Questions */}
      <Box as="section" py={{ base: '48px', md: '64px' }} bg="#FFFFFF">
        <Container maxW="960px" px={{ base: '16px', md: '24px' }}>
          <SectionHeading
            eyebrow="Quick Answers"
            title="Frequently Asked Questions"
            subtitle="Find clear answers regarding appointments, hospital hours, insurance, and billing."
            align="center"
          />

          {loading ? (
            <LoadingSkeleton count={3} columns={{ base: 1 }} height="compact" />
          ) : (
            <FAQAccordion faqs={faqs} />
          )}

          <Flex justify="center" mt="20px">
            <Button variant="outlineBlue" size="md" rightIcon={<LuArrowRight />} onClick={() => navigate('/faq')}>
              View All FAQs
            </Button>
          </Flex>
        </Container>
      </Box>

      {/* M. Insurance Partners */}
      <Box as="section" id="insurance" py={{ base: '40px', md: '56px' }} bg="#F5F8FC" borderTop="1px solid #E2E8F0">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <SectionHeading
            eyebrow="Cashless &amp; Reimbursement"
            title="Supported Insurance Partners"
            subtitle="We collaborate with trusted health insurance providers for seamless claim processing."
            align="center"
          />

          {partners.length > 0 && (
            <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 5 }} spacing="16px">
              {partners.map((partner) => (
                <Box
                  key={partner._id || partner.code}
                  bg="#FFFFFF"
                  border="1px solid #E2E8F0"
                  borderRadius="10px"
                  p="18px 16px"
                  textAlign="center"
                  transition="all 0.2s ease"
                  _hover={{ borderColor: '#174B87', boxShadow: '0 6px 18px rgba(16,43,80,0.06)' }}
                >
                  <Flex
                    w="40px"
                    h="40px"
                    mx="auto"
                    mb="10px"
                    borderRadius="8px"
                    bg="#EEF4FB"
                    color="#174B87"
                    align="center"
                    justify="center"
                  >
                    <Icon as={LuShieldCheck} w="20px" h="20px" />
                  </Flex>
                  <Text fontSize="14px" fontWeight="700" color="#172B3D" mb="4px">
                    {partner.name}
                  </Text>
                  <Text fontSize="12px" color="#64748B" noOfLines={2}>
                    {partner.coverageTypes?.join(' • ') || 'Cashless Care'}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          )}
        </Container>
      </Box>

      {/* N. Hospital Contact Information (Dark Navy) */}
      <Box as="section" py={{ base: '44px', md: '56px' }} bg="#102B50" color="#FFFFFF">
        <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing="24px">
            <Box bg="rgba(255,255,255,0.05)" border="1px solid rgba(255,255,255,0.12)" borderRadius="12px" p="22px">
              <HStack spacing="10px" mb="10px" color="#55CAD2">
                <Icon as={LuMapPin} w="20px" h="20px" />
                <Text fontSize="15px" fontWeight="700" color="#FFFFFF">Hospital Address</Text>
              </HStack>
              <Text fontSize="13px" color="#CBD5E1" lineHeight="1.65" mb="10px">
                {settings?.address}
              </Text>
              <Link
                href={settings?.directionsUrl || '#'}
                isExternal
                fontSize="13px"
                fontWeight="700"
                color="#55CAD2"
                display="inline-flex"
                alignItems="center"
                gap="6px"
              >
                Get Directions <Icon as={LuExternalLink} w="13px" h="13px" />
              </Link>
            </Box>

            <Box bg="rgba(255,255,255,0.05)" border="1px solid rgba(255,255,255,0.12)" borderRadius="12px" p="22px">
              <HStack spacing="10px" mb="10px" color="#55CAD2">
                <Icon as={LuPhone} w="20px" h="20px" />
                <Text fontSize="15px" fontWeight="700" color="#FFFFFF">Contact Numbers</Text>
              </HStack>
              <VStack align="flex-start" spacing="6px" fontSize="13px" color="#CBD5E1">
                <Text>Reception: <Link href={`tel:${settings?.phone}`} color="#FFFFFF" fontWeight="600">{settings?.phone}</Link></Text>
                <Text>Emergency: <Link href={`tel:${settings?.emergencyPhone}`} color="#55CAD2" fontWeight="700">{settings?.emergencyPhone}</Link></Text>
              </VStack>
            </Box>

            <Box bg="rgba(255,255,255,0.05)" border="1px solid rgba(255,255,255,0.12)" borderRadius="12px" p="22px">
              <HStack spacing="10px" mb="10px" color="#55CAD2">
                <Icon as={LuMail} w="20px" h="20px" />
                <Text fontSize="15px" fontWeight="700" color="#FFFFFF">Email Support</Text>
              </HStack>
              <VStack align="flex-start" spacing="6px" fontSize="13px" color="#CBD5E1">
                <Text>General: <Link href={`mailto:${settings?.email}`} color="#FFFFFF" fontWeight="600">{settings?.email}</Link></Text>
                <Text>Careers: <Link href={`mailto:${settings?.careersEmail || settings?.email}`} color="#FFFFFF" fontWeight="600">{settings?.careersEmail || settings?.email}</Link></Text>
              </VStack>
            </Box>

            <Box bg="rgba(255,255,255,0.05)" border="1px solid rgba(255,255,255,0.12)" borderRadius="12px" p="22px">
              <HStack spacing="10px" mb="10px" color="#55CAD2">
                <Icon as={LuClock} w="20px" h="20px" />
                <Text fontSize="15px" fontWeight="700" color="#FFFFFF">Working Hours</Text>
              </HStack>
              <VStack align="flex-start" spacing="5px" fontSize="13px" color="#CBD5E1">
                <Text>{settings?.workingHours?.weekdays}</Text>
                <Text>{settings?.workingHours?.saturday}</Text>
                <Text color="#55CAD2" fontWeight="600">{settings?.workingHours?.sunday}</Text>
              </VStack>
            </Box>
          </SimpleGrid>
        </Container>
      </Box>

      {/* O. Newsletter Subscription */}
      <Box as="section" py={{ base: '40px', md: '52px' }} bg="#EEF4FB" borderTop="1px solid #D6E4F5">
        <Container maxW="960px" px={{ base: '16px', md: '24px' }}>
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align={{ base: 'stretch', md: 'center' }}
            justify="space-between"
            gap="24px"
            bg="#FFFFFF"
            border="1px solid #E2E8F0"
            borderRadius="12px"
            p={{ base: '24px', md: '32px' }}
          >
            <Box flex="1">
              <Text fontSize="12px" fontWeight="700" color="#079BA5" textTransform="uppercase" letterSpacing="1px" mb="4px">
                Wellness Updates
              </Text>
              <Heading as="h3" fontSize="22px" fontWeight="800" color="#102B50" mb="6px">
                Subscribe to Our Health Newsletter
              </Heading>
              <Text fontSize="14px" color="#64748B">
                Receive seasonal health advisories, preventive screening reminders, and clinic updates.
              </Text>
            </Box>

            <Box as="form" onSubmit={handleSubscribe} flex="1">
              <HStack spacing="10px" mb="10px">
                <Input
                  type="email"
                  h="44px"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  aria-label="Newsletter email address"
                />
                <Button
                  type="submit"
                  variant="primaryBlue"
                  h="44px"
                  px="22px"
                  flexShrink={0}
                  isLoading={subscribing}
                >
                  Subscribe
                </Button>
              </HStack>
              <Checkbox
                size="sm"
                colorScheme="teal"
                isChecked={newsletterConsent}
                onChange={(e) => setNewsletterConsent(e.target.checked)}
              >
                <Text fontSize="12px" color="#64748B">
                  I agree to receive health updates and can unsubscribe at any time.
                </Text>
              </Checkbox>
            </Box>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;

import React, { useContext, useEffect, useState } from 'react';
import {
  Alert,
  AlertIcon,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Icon,
  Input,
  List,
  ListItem,
  Select,
  Text,
  Textarea,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { LuArrowLeft, LuCheckCircle2, LuClock, LuFileCheck2 } from 'react-icons/lu';
import { ErrorState, LoadingSkeleton, LoginModal, SEOHead } from '../../components';
import { PackageService } from '../../services/package.service';
import { AuthContext } from '../../context/AuthContext';
import { HospitalContext } from '../../context/HospitalContext';
import { getErrorMessage } from '../../services/api';

const HealthPackageDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { isAuthenticated, user } = useContext(AuthContext);
  const { formatPrice } = useContext(HospitalContext);

  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    patientName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredSlot: '08:00 AM',
    notes: '',
  });

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        patientName: prev.patientName || `${user.firstname || ''} ${user.lastname || ''}`.trim(),
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    const loadPkg = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await PackageService.getPackageBySlug(slug);
        setPkg(res.data);
      } catch (err) {
        setError(err?.response?.data?.error || 'Package not found.');
      } finally {
        setLoading(false);
      }
    };
    loadPkg();
  }, [slug]);

  const handleBookPackage = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setLoginOpen(true);
      return;
    }
    if (!form.patientName || !form.email || !form.phone || !form.preferredDate) {
      return toast({
        title: 'Please fill in all required booking fields.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }

    try {
      setSubmitting(true);
      const res = await PackageService.bookPackage({
        packageId: pkg._id,
        ...form,
      });
      toast({
        title: res.message || 'Health package booked!',
        status: 'success',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
      navigate('/dashboard/packages');
    } catch (err) {
      toast({
        title: getErrorMessage(err, 'Failed to book health package.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Container maxW="1280px" py="40px" px={{ base: '16px', md: '24px' }}>
        <LoadingSkeleton count={2} columns={{ base: 1, lg: 2 }} />
      </Container>
    );
  }

  if (error || !pkg) {
    return (
      <Container maxW="960px" py="48px" px={{ base: '16px', md: '24px' }}>
        <ErrorState title="Package Unavailable" message={error} onRetry={() => navigate('/packages')} />
      </Container>
    );
  }

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead title={pkg.name} description={pkg.description} />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <Button
          variant="ghost"
          color="#174B87"
          leftIcon={<LuArrowLeft />}
          mb="20px"
          onClick={() => navigate('/packages')}
        >
          Back to Health Packages
        </Button>

        <Flex direction={{ base: 'column', lg: 'row' }} gap="28px" align="flex-start">
          {/* Package Overview */}
          <Box flex="1.2" w="100%" bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p={{ base: '22px', md: '32px' }}>
            <HStack spacing="10px" mb="12px">
              <Badge bg="#EEF4FB" color="#174B87" px="10px" py="4px" borderRadius="6px">
                {pkg.category}
              </Badge>
              {pkg.isRecommended && (
                <Badge bg="#079BA5" color="#FFFFFF" px="10px" py="4px" borderRadius="6px">
                  Recommended
                </Badge>
              )}
            </HStack>

            <Heading as="h1" fontSize={{ base: '26px', md: '34px' }} fontWeight="800" color="#102B50" mb="8px">
              {pkg.name}
            </Heading>
            <Text fontSize="14px" fontWeight="600" color="#079BA5" mb="12px">
              Recommended for: {pkg.recommendedFor}
            </Text>
            <Text fontSize="15px" color="#64748B" lineHeight="1.75" mb="20px">
              {pkg.description}
            </Text>

            <HStack spacing="12px" align="baseline" mb="20px">
              <Text fontSize="34px" fontWeight="800" color="#174B87">
                {formatPrice(pkg.price)}
              </Text>
              {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                <Text fontSize="18px" color="#94A3B8" textDecoration="line-through">
                  {formatPrice(pkg.originalPrice)}
                </Text>
              )}
            </HStack>

            <HStack spacing="20px" flexWrap="wrap" fontSize="13px" color="#64748B" mb="24px">
              <HStack spacing="6px">
                <Icon as={LuClock} color="#079BA5" />
                <Text>Duration: {pkg.duration}</Text>
              </HStack>
              <HStack spacing="6px">
                <Icon as={LuFileCheck2} color="#079BA5" />
                <Text>Reports: {pkg.reportDelivery}</Text>
              </HStack>
              <Text fontWeight="600" color="#174B87">
                {pkg.fastingRequired ? '10–12 hrs Fasting Required' : 'No Fasting Required'}
              </Text>
            </HStack>

            <Divider borderColor="#E2E8F0" mb="20px" />

            <Heading as="h2" fontSize="18px" fontWeight="700" color="#102B50" mb="14px">
              Included Diagnostic Tests &amp; Consultations ({pkg.includedTests?.length || 0})
            </Heading>
            <List spacing="10px">
              {(pkg.includedTests || []).map((test, idx) => (
                <ListItem key={idx} display="flex" alignItems="center" gap="10px" fontSize="14px" color="#172B3D">
                  <Icon as={LuCheckCircle2} color="#16A34A" w="17px" h="17px" flexShrink={0} />
                  <Text>{test}</Text>
                </ListItem>
              ))}
            </List>
          </Box>

          {/* Booking Form */}
          <Box
            as="form"
            onSubmit={handleBookPackage}
            flex="0.9"
            w="100%"
            bg="#FFFFFF"
            border="1px solid #E2E8F0"
            borderRadius="12px"
            p={{ base: '22px', md: '28px' }}
          >
            <VStack spacing="16px" align="stretch">
              <Heading as="h2" fontSize="20px" fontWeight="800" color="#102B50">
                Book This Package
              </Heading>

              {!isAuthenticated && (
                <Alert status="info" borderRadius="8px" fontSize="13px" bg="#EEF4FB" color="#174B87">
                  <AlertIcon color="#174B87" />
                  Sign in required to confirm your package booking.
                </Alert>
              )}

              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Patient Full Name</FormLabel>
                <Input
                  h="42px"
                  value={form.patientName}
                  onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Email Address</FormLabel>
                <Input
                  type="email"
                  h="42px"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Phone Number</FormLabel>
                <Input
                  h="42px"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Preferred Checkup Date</FormLabel>
                <Input
                  type="date"
                  h="42px"
                  min={todayStr}
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                />
              </FormControl>

              <FormControl>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Preferred Reporting Slot</FormLabel>
                <Select
                  h="42px"
                  value={form.preferredSlot}
                  onChange={(e) => setForm({ ...form, preferredSlot: e.target.value })}
                >
                  <option value="07:30 AM">07:30 AM (Morning Fasting)</option>
                  <option value="08:00 AM">08:00 AM (Morning Fasting)</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">Notes (Optional)</FormLabel>
                <Textarea
                  rows={2}
                  placeholder="Any existing conditions or medications..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </FormControl>

              <Button type="submit" variant="primaryBlue" h="46px" isLoading={submitting}>
                Confirm Package Booking ({formatPrice(pkg.price)})
              </Button>
            </VStack>
          </Box>
        </Flex>
      </Container>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </Box>
  );
};

export default HealthPackageDetails;

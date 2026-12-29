import React, { useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  List,
  ListItem,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { LuArrowLeft, LuCalendarCheck, LuCheckCircle2, LuClock } from 'react-icons/lu';
import {
  ErrorState,
  FeaturedDoctorCard,
  LoadingSkeleton,
  SEOHead,
} from '../../components';
import { getMedicalIcon } from '../../components/MedicalIcon';
import { ContentService } from '../../services/content.service';

const ServiceDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadService = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await ContentService.getServiceBySlug(slug);
        setService(res.data);
      } catch (err) {
        setError(err?.response?.data?.error || 'Service not found.');
      } finally {
        setLoading(false);
      }
    };
    loadService();
  }, [slug]);

  if (loading) {
    return (
      <Container maxW="1280px" py="40px" px={{ base: '16px', md: '24px' }}>
        <LoadingSkeleton count={2} columns={{ base: 1, md: 2 }} />
      </Container>
    );
  }

  if (error || !service) {
    return (
      <Container maxW="960px" py="48px" px={{ base: '16px', md: '24px' }}>
        <ErrorState title="Service Unavailable" message={error} onRetry={() => navigate('/services')} />
      </Container>
    );
  }

  const IconComp = getMedicalIcon(service.icon);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead title={service.title} description={service.shortDescription} />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <Button
          variant="ghost"
          color="#174B87"
          leftIcon={<LuArrowLeft />}
          mb="20px"
          onClick={() => navigate('/services')}
        >
          Back to All Services
        </Button>

        <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p={{ base: '24px', md: '36px' }} mb="40px">
          <Flex direction={{ base: 'column', lg: 'row' }} justify="space-between" gap="24px" align="flex-start">
            <VStack align="flex-start" spacing="14px" flex="1.3">
              <HStack spacing="12px">
                <Flex w="52px" h="52px" borderRadius="10px" bg="#EEF4FB" color="#174B87" align="center" justify="center">
                  <Icon as={IconComp} w="26px" h="26px" />
                </Flex>
                <Badge bg="#E9F9FA" color="#079BA5" px="10px" py="4px" borderRadius="6px">
                  {service.departmentName}
                </Badge>
              </HStack>

              <Heading as="h1" fontSize={{ base: '28px', md: '36px' }} fontWeight="800" color="#102B50">
                {service.title}
              </Heading>

              <Text fontSize="15px" color="#64748B" lineHeight="1.75">
                {service.description}
              </Text>

              {service.estimatedDuration && (
                <HStack spacing="6px" fontSize="13px" fontWeight="600" color="#174B87">
                  <Icon as={LuClock} color="#079BA5" />
                  <Text>Typical Consultation Duration: {service.estimatedDuration}</Text>
                </HStack>
              )}
            </VStack>

            <Box flex="0.9" w="100%" bg="#F5F8FC" border="1px solid #E2E8F0" borderRadius="10px" p="22px">
              <Text fontSize="15px" fontWeight="700" color="#102B50" mb="12px">
                What This Service Includes
              </Text>
              <List spacing="10px" mb="20px">
                {(service.features || []).map((f, idx) => (
                  <ListItem key={idx} display="flex" alignItems="center" gap="8px" fontSize="14px" color="#172B3D">
                    <Icon as={LuCheckCircle2} color="#16A34A" w="16px" h="16px" flexShrink={0} />
                    <Text>{f}</Text>
                  </ListItem>
                ))}
              </List>
              <Button
                variant="primaryBlue"
                w="100%"
                leftIcon={<LuCalendarCheck />}
                onClick={() => navigate(`/appointment?department=${encodeURIComponent(service.departmentSlug)}`)}
              >
                Book {service.departmentName} Consultation
              </Button>
            </Box>
          </Flex>
        </Box>

        {service.relatedDoctors?.length > 0 && (
          <Box>
            <Heading as="h2" fontSize="24px" fontWeight="800" color="#102B50" mb="20px">
              Specialists in {service.departmentName}
            </Heading>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing="20px">
              {service.relatedDoctors.map((doc) => (
                <FeaturedDoctorCard key={doc._id} doctor={doc} />
              ))}
            </SimpleGrid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default ServiceDetails;

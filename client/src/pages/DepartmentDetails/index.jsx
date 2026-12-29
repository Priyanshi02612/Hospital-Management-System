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
  Image,
  List,
  ListItem,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { LuArrowLeft, LuCalendarCheck, LuCheckCircle2 } from 'react-icons/lu';
import {
  EmptyState,
  ErrorState,
  FeaturedDoctorCard,
  LoadingSkeleton,
  SEOHead,
  ServiceCard,
} from '../../components';
import { getDepartmentImage } from '../../components/MedicalIcon';
import { ContentService } from '../../services/content.service';

const DepartmentDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDepartment = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await ContentService.getDepartmentBySlug(slug);
        setDepartment(res.data);
      } catch (err) {
        setError(err?.response?.data?.error || 'Department not found.');
      } finally {
        setLoading(false);
      }
    };
    loadDepartment();
  }, [slug]);

  if (loading) {
    return (
      <Container maxW="1280px" py="40px" px={{ base: '16px', md: '24px' }}>
        <LoadingSkeleton count={3} columns={{ base: 1, md: 3 }} />
      </Container>
    );
  }

  if (error || !department) {
    return (
      <Container maxW="960px" py="48px" px={{ base: '16px', md: '24px' }}>
        <ErrorState title="Department Not Found" message={error} onRetry={() => navigate('/departments')} />
      </Container>
    );
  }

  const imageSrc = department.imageUrl || getDepartmentImage(department.imageKey || department.slug);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead title={`${department.name} Department`} description={department.shortDescription} />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <Button
          variant="ghost"
          color="#174B87"
          leftIcon={<LuArrowLeft />}
          mb="20px"
          onClick={() => navigate('/departments')}
        >
          All Departments
        </Button>

        <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p={{ base: '20px', md: '32px' }} mb="36px">
          <Flex direction={{ base: 'column', lg: 'row' }} gap="28px" align="center">
            <VStack align="flex-start" spacing="14px" flex="1.2">
              <HStack spacing="10px">
                <Badge bg="#EEF4FB" color="#174B87" px="10px" py="4px" borderRadius="6px">
                  Medical Department
                </Badge>
                {department.emergencySupport && (
                  <Badge bg="#E9F9FA" color="#079BA5" px="10px" py="4px" borderRadius="6px">
                    24/7 Emergency Support
                  </Badge>
                )}
              </HStack>

              <Heading as="h1" fontSize={{ base: '28px', md: '36px' }} fontWeight="800" color="#102B50">
                Department of {department.name}
              </Heading>

              <Text fontSize="15px" color="#64748B" lineHeight="1.75">
                {department.description}
              </Text>

              <Button
                variant="primaryBlue"
                leftIcon={<LuCalendarCheck />}
                onClick={() => navigate(`/appointment?department=${encodeURIComponent(department.slug)}`)}
              >
                Book {department.name} Appointment
              </Button>
            </VStack>

            <Box flex="0.9" w="100%">
              <Image src={imageSrc} alt={department.name} w="100%" maxH="300px" objectFit="cover" borderRadius="10px" />
            </Box>
          </Flex>

          {(department.conditionsTreated?.length > 0 || department.facilities?.length > 0) && (
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing="24px" mt="28px" pt="24px" borderTop="1px solid #E2E8F0">
              <Box>
                <Text fontSize="15px" fontWeight="700" color="#102B50" mb="10px">
                  Conditions Treated
                </Text>
                <List spacing="8px">
                  {(department.conditionsTreated || []).map((c, idx) => (
                    <ListItem key={idx} display="flex" alignItems="center" gap="8px" fontSize="14px" color="#172B3D">
                      <Icon as={LuCheckCircle2} color="#079BA5" w="16px" h="16px" />
                      <Text>{c}</Text>
                    </ListItem>
                  ))}
                </List>
              </Box>
              <Box>
                <Text fontSize="15px" fontWeight="700" color="#102B50" mb="10px">
                  Facilities &amp; Technology
                </Text>
                <List spacing="8px">
                  {(department.facilities || []).map((f, idx) => (
                    <ListItem key={idx} display="flex" alignItems="center" gap="8px" fontSize="14px" color="#172B3D">
                      <Icon as={LuCheckCircle2} color="#174B87" w="16px" h="16px" />
                      <Text>{f}</Text>
                    </ListItem>
                  ))}
                </List>
              </Box>
            </SimpleGrid>
          )}
        </Box>

        {/* Doctors in department */}
        <Box mb="40px">
          <Heading as="h2" fontSize="24px" fontWeight="800" color="#102B50" mb="20px">
            {department.name} Specialists
          </Heading>
          {department.doctors?.length > 0 ? (
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing="20px">
              {department.doctors.map((doc) => (
                <FeaturedDoctorCard key={doc._id} doctor={doc} />
              ))}
            </SimpleGrid>
          ) : (
            <EmptyState
              title="No Specialists Listed Yet"
              description="Our scheduling desk can help connect you with an available specialist."
              actionLabel="Book Appointment"
              onAction={() => navigate('/appointment')}
            />
          )}
        </Box>

        {department.services?.length > 0 && (
          <Box>
            <Heading as="h2" fontSize="24px" fontWeight="800" color="#102B50" mb="20px">
              Related Clinical Services
            </Heading>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing="20px">
              {department.services.map((srv) => (
                <ServiceCard key={srv._id} service={srv} />
              ))}
            </SimpleGrid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default DepartmentDetails;

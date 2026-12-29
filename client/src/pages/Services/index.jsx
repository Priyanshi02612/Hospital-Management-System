import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  HStack,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  SimpleGrid,
} from '@chakra-ui/react';
import { LuSearch, LuStethoscope } from 'react-icons/lu';
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  SectionHeading,
  SEOHead,
  ServiceCard,
} from '../../components';
import { ContentService } from '../../services/content.service';

const ServicesListing = () => {
  const [services, setServices] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadServices = async () => {
    try {
      setLoading(true);
      setError('');
      const [srvRes, deptRes] = await Promise.all([
        ContentService.getServices({ department, search }),
        ContentService.getDepartments(),
      ]);
      setServices(srvRes.data || []);
      setDepartments(deptRes.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to load medical services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadServices, 250);
    return () => clearTimeout(timer);
  }, [department, search]);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="Medical Services"
        description="Browse diagnostic, preventive, surgical, and specialist medical services offered at ZeeCare Medical Center."
      />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <SectionHeading
          eyebrow="Clinical Care"
          title="Our Medical Services"
          subtitle="Comprehensive outpatient, diagnostic, and specialist medical services tailored to every stage of life."
        />

        <HStack
          spacing="14px"
          mb="28px"
          p="16px"
          bg="#FFFFFF"
          border="1px solid #E2E8F0"
          borderRadius="12px"
          flexDir={{ base: 'column', md: 'row' }}
        >
          <InputGroup flex="2">
            <InputLeftElement h="42px">
              <Icon as={LuSearch} color="#64748B" />
            </InputLeftElement>
            <Input
              h="42px"
              placeholder="Search medical services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </InputGroup>

          <Select
            flex="1"
            h="42px"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            aria-label="Filter services by department"
          >
            <option value="all">All Departments</option>
            {departments.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </Select>
        </HStack>

        {loading ? (
          <LoadingSkeleton count={6} columns={{ base: 1, sm: 2, lg: 3 }} />
        ) : error ? (
          <ErrorState message={error} onRetry={loadServices} />
        ) : services.length === 0 ? (
          <EmptyState
            icon={LuStethoscope}
            title="No Matching Services"
            description="Try clearing your search or selecting another department."
            actionLabel="Reset Filters"
            onAction={() => {
              setSearch('');
              setDepartment('all');
            }}
          />
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing="24px">
            {services.map((service) => (
              <ServiceCard key={service._id || service.slug} service={service} />
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  );
};

export default ServicesListing;

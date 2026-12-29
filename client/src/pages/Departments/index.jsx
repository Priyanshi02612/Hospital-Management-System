import React, { useEffect, useState } from 'react';
import { Box, Container, SimpleGrid } from '@chakra-ui/react';
import {
  DepartmentCard,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  SectionHeading,
  SEOHead,
} from '../../components';
import { ContentService } from '../../services/content.service';

const DepartmentsListing = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDepartments = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await ContentService.getDepartments();
      setDepartments(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to load departments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="Departments & Specialties"
        description="Explore specialized medical departments at ZeeCare Medical Center including Cardiology, Neurology, Orthopedics, Pediatrics, and more."
      />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <SectionHeading
          eyebrow="Centers of Excellence"
          title="Medical Departments"
          subtitle="Discover our specialized departments staffed by experienced physicians and supported by modern technology."
        />

        {loading ? (
          <LoadingSkeleton count={6} columns={{ base: 1, sm: 2, lg: 3 }} />
        ) : error ? (
          <ErrorState message={error} onRetry={loadDepartments} />
        ) : departments.length === 0 ? (
          <EmptyState title="No Departments Found" description="Departments will be published soon." />
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing="24px">
            {departments.map((dept) => (
              <DepartmentCard key={dept._id || dept.slug} department={dept} />
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  );
};

export default DepartmentsListing;

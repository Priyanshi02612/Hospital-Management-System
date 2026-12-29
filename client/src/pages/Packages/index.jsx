import React, { useEffect, useState } from 'react';
import { Box, Container, SimpleGrid } from '@chakra-ui/react';
import {
  EmptyState,
  ErrorState,
  HealthPackageCard,
  LoadingSkeleton,
  SectionHeading,
  SEOHead,
} from '../../components';
import { PackageService } from '../../services/package.service';

const HealthPackages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPackages = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await PackageService.getPackages();
      setPackages(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to load health packages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPackages();
  }, []);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="Health Checkup Packages"
        description="Compare preventive health checkup packages at ZeeCare Medical Center including Basic, Premium, and Advanced Full Body Checkups."
      />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <SectionHeading
          eyebrow="Preventive Healthcare"
          title="Health Checkup Packages"
          subtitle="Comprehensive diagnostic panels and physician consultations designed for proactive wellness."
        />

        {loading ? (
          <LoadingSkeleton count={3} columns={{ base: 1, md: 3 }} />
        ) : error ? (
          <ErrorState message={error} onRetry={loadPackages} />
        ) : packages.length === 0 ? (
          <EmptyState title="No Health Packages Available" description="Check back soon for new preventive screening packages." />
        ) : (
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing="24px">
            {packages.map((pkg) => (
              <HealthPackageCard key={pkg._id || pkg.slug} pkg={pkg} />
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  );
};

export default HealthPackages;

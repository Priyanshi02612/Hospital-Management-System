import { useContext, useEffect } from 'react';
import { Box, Container, SimpleGrid, Text } from '@chakra-ui/react';
import { useSearchParams } from 'react-router-dom';
import { LuStethoscope } from 'react-icons/lu';
import {
  EmptyState,
  ErrorState,
  FeaturedDoctorCard,
  LoadingSkeleton,
  Pagination,
  SearchBar,
  SectionHeading,
  SEOHead,
} from '../../components';
import { DoctorContext } from '../../context/DoctorContext';

const FeaturedDoctors = () => {
  const [searchParams] = useSearchParams();
  const {
    filteredDoctors,
    meta,
    page,
    setPage,
    setDepartment,
    setSearchQuery,
    setSpecialization,
    fetchingDoctors,
    error,
    refetchDoctors,
    resetFilters,
  } = useContext(DoctorContext);

  useEffect(() => {
    const deptParam = searchParams.get('department');
    const searchParam = searchParams.get('search');
    const specParam = searchParams.get('specialization');
    if (deptParam) setDepartment(deptParam.toLowerCase());
    if (searchParam) setSearchQuery(searchParam);
    if (specParam) setSpecialization(specParam);
  }, [searchParams, setDepartment, setSearchQuery, setSpecialization]);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="Our Doctors"
        description="Search and filter verified doctors at ZeeCare Medical Center by department, availability, consultation fee, and experience."
      />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <SectionHeading
          eyebrow="Medical Directory"
          title="Find a Specialist Doctor"
          subtitle="Search by doctor name or filter by department, specialization, availability, consultation fee, and clinical experience."
        />

        <SearchBar />

        {!fetchingDoctors && !error && (
          <Text fontSize="13px" fontWeight="600" color="#64748B" mb="16px">
            Showing {filteredDoctors.length} of {meta?.total ?? filteredDoctors.length} specialist(s)
          </Text>
        )}

        {fetchingDoctors ? (
          <LoadingSkeleton count={6} columns={{ base: 1, sm: 2, lg: 3 }} />
        ) : error ? (
          <ErrorState message={error} onRetry={refetchDoctors} />
        ) : filteredDoctors.length === 0 ? (
          <EmptyState
            icon={LuStethoscope}
            title="No Doctors Match Your Filters"
            description="Try adjusting your search query, department, or fee filter to view more specialists."
            actionLabel="Clear All Filters"
            onAction={resetFilters}
          />
        ) : (
          <>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="20px">
              {filteredDoctors.map((doctor) => (
                <FeaturedDoctorCard key={doctor._id} doctor={doctor} />
              ))}
            </SimpleGrid>

            <Pagination
              page={meta?.page || page}
              totalPages={meta?.totalPages || 1}
              onPageChange={(next) => {
                setPage(next);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </>
        )}
      </Container>
    </Box>
  );
};

export default FeaturedDoctors;

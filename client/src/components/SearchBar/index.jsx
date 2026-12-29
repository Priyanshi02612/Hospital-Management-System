import { useContext, useMemo } from 'react';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Icon,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Select,
  SimpleGrid,
  Tag,
  TagCloseButton,
  TagLabel,
} from '@chakra-ui/react';
import { LuSearch, LuRotateCcw, LuX } from 'react-icons/lu';
import { DoctorContext } from '../../context/DoctorContext';
import { HospitalContext } from '../../context/HospitalContext';

const FALLBACK_DEPARTMENTS = [
  { slug: 'cardiology', name: 'Cardiology' },
  { slug: 'neurology', name: 'Neurology' },
  { slug: 'orthopedics', name: 'Orthopedics' },
  { slug: 'pediatrics', name: 'Pediatrics' },
  { slug: 'dermatology', name: 'Dermatology' },
  { slug: 'oncology', name: 'Oncology' },
  { slug: 'radiology', name: 'Radiology' },
  { slug: 'physical therapy', name: 'Physical Therapy' },
  { slug: 'ent', name: 'ENT' },
];

const FEE_RANGES = [
  { value: '', label: 'Any Consultation Fee', min: '', max: '' },
  { value: '0-500', label: 'Up to ₹500', min: '', max: '500' },
  { value: '500-1000', label: '₹500 – ₹1,000', min: '500', max: '1000' },
  { value: '1000-2000', label: '₹1,000 – ₹2,000', min: '1000', max: '2000' },
  { value: '2000+', label: 'Above ₹2,000', min: '2000', max: '' },
];

const SearchBar = () => {
  const {
    searchQuery,
    setSearchQuery,
    department,
    setDepartment,
    specialization,
    setSpecialization,
    gender,
    setGender,
    availableOnly,
    setAvailableOnly,
    minFee,
    maxFee,
    setFeeRange,
    sort,
    setSort,
    resetFilters,
    hasActiveFilters,
  } = useContext(DoctorContext);
  const { departments } = useContext(HospitalContext);

  const departmentOptions = useMemo(() => {
    if (departments && departments.length > 0) return departments;
    return FALLBACK_DEPARTMENTS;
  }, [departments]);

  const currentFeeRange = useMemo(() => {
    const matched = FEE_RANGES.find((r) => r.min === minFee && r.max === maxFee);
    return matched ? matched.value : '';
  }, [minFee, maxFee]);

  return (
    <Box
      p="20px"
      bg="#FFFFFF"
      borderRadius="12px"
      border="1px solid #E2E8F0"
      boxShadow="0 2px 10px rgba(16, 43, 80, 0.04)"
      mb="24px"
    >
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing="14px" alignItems="flex-end">
        <FormControl gridColumn={{ md: 'span 2' }}>
          <FormLabel fontSize="12px" fontWeight="700" color="#64748B" mb="4px">
            Search Doctor
          </FormLabel>
          <InputGroup>
            <InputLeftElement h="42px">
              <Icon as={LuSearch} color="#64748B" w="17px" h="17px" />
            </InputLeftElement>
            <Input
              h="42px"
              placeholder="Search by doctor name, specialization, or qualification..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <InputRightElement h="42px">
                <IconButton
                  aria-label="Clear search"
                  icon={<LuX size={15} />}
                  size="xs"
                  variant="ghost"
                  onClick={() => setSearchQuery('')}
                />
              </InputRightElement>
            )}
          </InputGroup>
        </FormControl>

        <FormControl>
          <FormLabel fontSize="12px" fontWeight="700" color="#64748B" mb="4px">
            Department
          </FormLabel>
          <Select
            h="42px"
            value={department || 'all'}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="all">All Departments</option>
            {departmentOptions.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel fontSize="12px" fontWeight="700" color="#64748B" mb="4px">
            Specialization
          </FormLabel>
          <Input
            h="42px"
            placeholder="e.g. Heart, Spine, Pediatric..."
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
          />
        </FormControl>
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing="14px" mt="14px" alignItems="flex-end">
        <FormControl>
          <FormLabel fontSize="12px" fontWeight="700" color="#64748B" mb="4px">
            Availability
          </FormLabel>
          <Select
            h="40px"
            value={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="true">Available Only</option>
            <option value="false">Unavailable</option>
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel fontSize="12px" fontWeight="700" color="#64748B" mb="4px">
            Consultation Fee
          </FormLabel>
          <Select
            h="40px"
            value={currentFeeRange}
            onChange={(e) => {
              const chosen = FEE_RANGES.find((r) => r.value === e.target.value) || FEE_RANGES[0];
              setFeeRange(chosen.min, chosen.max);
            }}
            aria-label="Filter by consultation fee"
          >
            {FEE_RANGES.map((r) => (
              <option key={r.value || 'any'} value={r.value}>
                {r.label}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel fontSize="12px" fontWeight="700" color="#64748B" mb="4px">
            Gender
          </FormLabel>
          <Select
            h="40px"
            value={gender || 'all'}
            onChange={(e) => setGender(e.target.value)}
            aria-label="Filter by doctor gender"
          >
            <option value="all">All Genders</option>
            <option value="male">Male Doctor</option>
            <option value="female">Female Doctor</option>
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel fontSize="12px" fontWeight="700" color="#64748B" mb="4px">
            Sort By
          </FormLabel>
          <Select h="40px" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="experience_desc">Experience: High to Low</option>
            <option value="experience_asc">Experience: Low to High</option>
            <option value="fee_asc">Fee: Low to High</option>
            <option value="fee_desc">Fee: High to Low</option>
            <option value="rating_desc">Highest Rated</option>
          </Select>
        </FormControl>
      </SimpleGrid>

      {hasActiveFilters && (
        <Flex
          mt="14px"
          pt="14px"
          borderTop="1px solid #E2E8F0"
          justify="space-between"
          align="center"
          flexWrap="wrap"
          gap="10px"
        >
          <HStack spacing="8px" flexWrap="wrap">
            {searchQuery.trim() && (
              <Tag size="sm" borderRadius="full" bg="#EEF4FB" color="#174B87">
                <TagLabel>Search: {searchQuery}</TagLabel>
                <TagCloseButton onClick={() => setSearchQuery('')} />
              </Tag>
            )}
            {department && (
              <Tag size="sm" borderRadius="full" bg="#EEF4FB" color="#174B87" textTransform="capitalize">
                <TagLabel>Dept: {department}</TagLabel>
                <TagCloseButton onClick={() => setDepartment('')} />
              </Tag>
            )}
            {specialization && (
              <Tag size="sm" borderRadius="full" bg="#EEF4FB" color="#174B87">
                <TagLabel>Specialty: {specialization}</TagLabel>
                <TagCloseButton onClick={() => setSpecialization('')} />
              </Tag>
            )}
            {availableOnly && (
              <Tag size="sm" borderRadius="full" bg="#E9F9FA" color="#05686F">
                <TagLabel>{availableOnly === 'true' ? 'Available Only' : 'Unavailable'}</TagLabel>
                <TagCloseButton onClick={() => setAvailableOnly('')} />
              </Tag>
            )}
            {gender && (
              <Tag size="sm" borderRadius="full" bg="#EEF4FB" color="#174B87" textTransform="capitalize">
                <TagLabel>Gender: {gender}</TagLabel>
                <TagCloseButton onClick={() => setGender('')} />
              </Tag>
            )}
            {(minFee !== '' || maxFee !== '') && (
              <Tag size="sm" borderRadius="full" bg="#EEF4FB" color="#174B87">
                <TagLabel>
                  Fee: {FEE_RANGES.find((r) => r.value === currentFeeRange)?.label || `${minFee}-${maxFee}`}
                </TagLabel>
                <TagCloseButton onClick={() => setFeeRange('', '')} />
              </Tag>
            )}
          </HStack>

          <Button
            size="sm"
            variant="ghost"
            color="#174B87"
            leftIcon={<LuRotateCcw size={14} />}
            onClick={resetFilters}
          >
            Reset Filters
          </Button>
        </Flex>
      )}
    </Box>
  );
};

export default SearchBar;

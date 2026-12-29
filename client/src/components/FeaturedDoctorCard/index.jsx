import React, { useContext } from 'react';
import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import {
  LuBriefcase,
  LuCalendarCheck,
  LuGraduationCap,
  LuUser,
} from 'react-icons/lu';
import userAvatar from '../../assets/user_avatar.png';
import { HospitalContext } from '../../context/HospitalContext';

const FeaturedDoctorCard = ({ doctor, onBookAppointment }) => {
  const navigate = useNavigate();
  const { formatPrice } = useContext(HospitalContext);
  const isAvailable = doctor?.isAvailable !== false;

  const profilePath = `/doctor/${encodeURIComponent(
    `${doctor.firstname}-${doctor.lastname}:${doctor._id}`
  )}`;

  const handleBookClick = () => {
    if (onBookAppointment) {
      onBookAppointment(doctor);
    } else {
      navigate(`/appointment?doctorId=${doctor._id}&department=${encodeURIComponent(doctor.doctorDepartment || '')}`);
    }
  };

  return (
    <Box
      bg="#FFFFFF"
      border="1px solid #E2E8F0"
      borderRadius="12px"
      overflow="hidden"
      boxShadow="0 2px 10px rgba(16, 43, 80, 0.04)"
      transition="all 0.2s ease"
      _hover={{
        transform: 'translateY(-3px)',
        boxShadow: '0 10px 24px rgba(16, 43, 80, 0.08)',
        borderColor: '#174B87',
      }}
      display="flex"
      flexDirection="column"
      h="100%"
    >
      {/* Top Image & Availability */}
      <Box position="relative" h="220px" bg="#EEF4FB" overflow="hidden">
        <Image
          src={doctor.doctorAvtar?.url || userAvatar}
          alt={`Dr. ${doctor.firstname} ${doctor.lastname}`}
          w="100%"
          h="100%"
          objectFit="cover"
          objectPosition="top center"
        />
        <Badge
          position="absolute"
          top="12px"
          right="12px"
          bg={isAvailable ? '#16A34A' : '#64748B'}
          color="#FFFFFF"
          px="10px"
          py="4px"
          borderRadius="6px"
          fontSize="11px"
          fontWeight="700"
        >
          {isAvailable ? 'Available' : 'Unavailable'}
        </Badge>
      </Box>

      {/* Details */}
      <Flex p="20px" direction="column" justify="space-between" flex="1">
        <VStack align="flex-start" spacing="10px">
          <Badge
            bg="#E9F9FA"
            color="#079BA5"
            px="10px"
            py="3px"
            borderRadius="6px"
            fontSize="11px"
            fontWeight="700"
            textTransform="capitalize"
          >
            {doctor.specialization || doctor.doctorDepartment || 'Specialist'}
          </Badge>

          <Heading as="h3" fontSize="18px" fontWeight="800" color="#172B3D" lineHeight="1.3">
            Dr. {doctor.firstname} {doctor.lastname}
          </Heading>

          <VStack align="flex-start" spacing="6px" fontSize="13px" color="#64748B" w="100%">
            <HStack spacing="8px">
              <Icon as={LuGraduationCap} color="#174B87" w="15px" h="15px" flexShrink={0} />
              <Text noOfLines={1}>{doctor.qualification || 'MBBS, MD'}</Text>
            </HStack>
            <HStack spacing="8px">
              <Icon as={LuBriefcase} color="#174B87" w="15px" h="15px" flexShrink={0} />
              <Text>{doctor.experienceYears ?? 5}+ Years Experience</Text>
            </HStack>
          </VStack>
        </VStack>

        <Box mt="16px">
          <Divider borderColor="#E2E8F0" mb="14px" />

          <HStack justify="space-between" align="center" mb="14px">
            <Text fontSize="12px" fontWeight="600" color="#64748B">
              Consultation Fee
            </Text>
            <Text fontSize="17px" fontWeight="800" color="#174B87">
              {formatPrice(doctor.fees || 500)}
            </Text>
          </HStack>

          <HStack spacing="10px">
            <Button
              flex="1"
              size="sm"
              h="38px"
              variant="outlineBlue"
              leftIcon={<LuUser size={14} />}
              onClick={() => navigate(profilePath)}
            >
              View Profile
            </Button>
            <Button
              flex="1"
              size="sm"
              h="38px"
              variant="primaryBlue"
              leftIcon={<LuCalendarCheck size={14} />}
              isDisabled={!isAvailable}
              onClick={handleBookClick}
            >
              Book
            </Button>
          </HStack>
        </Box>
      </Flex>
    </Box>
  );
};

export default FeaturedDoctorCard;

import React, { useContext } from 'react';
import {
  Badge,
  Box,
  Card,
  Divider,
  Flex,
  HStack,
  Icon,
  Image,
  Text,
  VStack,
} from '@chakra-ui/react';
import {
  LuGraduationCap,
  LuBriefcase,
  LuLanguages,
  LuMail,
  LuPhone,
  LuStar,
} from 'react-icons/lu';
import userAvatar from '../../assets/user_avatar.png';
import { HospitalContext } from '../../context/HospitalContext';

const DoctorCard = ({ doctor }) => {
  const { formatPrice } = useContext(HospitalContext);
  const isAvailable = doctor?.isAvailable !== false;

  return (
    <Card
      p={{ base: '20px', md: '28px' }}
      borderRadius="12px"
      bg="#FFFFFF"
      border="1px solid #E2E8F0"
      boxShadow="0 2px 12px rgba(16, 43, 80, 0.05)"
      w="100%"
    >
      <Flex
        gap="24px"
        direction={{ base: 'column', md: 'row' }}
        align={{ base: 'center', md: 'flex-start' }}
      >
        <Box position="relative" flexShrink={0}>
          <Image
            src={doctor.doctorAvtar?.url || userAvatar}
            alt={`Dr. ${doctor.firstname} ${doctor.lastname}`}
            w="180px"
            h="210px"
            borderRadius="12px"
            objectFit="cover"
            objectPosition="top center"
            border="1px solid #E2E8F0"
          />
          <Badge
            position="absolute"
            top="10px"
            right="10px"
            bg={isAvailable ? '#16A34A' : '#64748B'}
            color="#FFFFFF"
            borderRadius="6px"
            px="10px"
            py="3px"
            fontSize="11px"
            fontWeight="700"
          >
            {isAvailable ? 'Available' : 'Unavailable'}
          </Badge>
        </Box>

        <VStack align={{ base: 'center', md: 'flex-start' }} spacing="10px" flex="1">
          <Badge
            bg="#E9F9FA"
            color="#079BA5"
            px="10px"
            py="3px"
            borderRadius="6px"
            fontSize="12px"
            fontWeight="700"
            textTransform="capitalize"
          >
            {doctor.specialization || doctor.doctorDepartment}
          </Badge>

          <Text fontSize={{ base: '24px', md: '28px' }} fontWeight="800" color="#102B50">
            Dr. {doctor.firstname} {doctor.lastname}
          </Text>

          <HStack spacing="16px" flexWrap="wrap" fontSize="14px" color="#64748B">
            <HStack spacing="6px">
              <Icon as={LuGraduationCap} color="#174B87" />
              <Text fontWeight="600">{doctor.qualification || 'MBBS, MD'}</Text>
            </HStack>
            <HStack spacing="6px">
              <Icon as={LuBriefcase} color="#174B87" />
              <Text fontWeight="600">{doctor.experienceYears ?? 5}+ Years Experience</Text>
            </HStack>
            <HStack spacing="5px">
              <Icon as={LuStar} color="#F59E0B" fill="#F59E0B" />
              <Text fontWeight="700" color="#172B3D">{doctor.rating || 4.8}</Text>
            </HStack>
          </HStack>

          <VStack align={{ base: 'center', md: 'flex-start' }} spacing="6px" fontSize="13px" color="#64748B" pt="4px">
            <HStack spacing="8px">
              <Icon as={LuLanguages} color="#079BA5" />
              <Text>{(doctor.languages || ['English', 'Hindi']).join(', ')}</Text>
            </HStack>
            {doctor.email && (
              <HStack spacing="8px">
                <Icon as={LuMail} color="#079BA5" />
                <Text>{doctor.email}</Text>
              </HStack>
            )}
            {doctor.phone && (
              <HStack spacing="8px">
                <Icon as={LuPhone} color="#079BA5" />
                <Text>{doctor.phone}</Text>
              </HStack>
            )}
          </VStack>

          <Box pt="6px">
            <Text fontSize="12px" color="#64748B" fontWeight="600">
              Consultation Fee
            </Text>
            <Text fontSize="22px" fontWeight="800" color="#174B87">
              {formatPrice(doctor.fees || 500)}
            </Text>
          </Box>
        </VStack>
      </Flex>

      <Divider my="20px" borderColor="#E2E8F0" />

      <Box>
        <Text fontSize="16px" fontWeight="700" color="#102B50" mb="8px">
          About Dr. {doctor.firstname} {doctor.lastname}
        </Text>
        <Text fontSize="14px" color="#64748B" lineHeight="1.75">
          {doctor.bio ||
            `Dr. ${doctor.firstname} ${doctor.lastname} is a dedicated specialist in ${doctor.doctorDepartment} with ${doctor.experienceYears ?? 5}+ years of clinical practice, focused on evidence-based diagnosis, preventive counseling, and compassionate patient care.`}
        </Text>
      </Box>
    </Card>
  );
};

export default DoctorCard;

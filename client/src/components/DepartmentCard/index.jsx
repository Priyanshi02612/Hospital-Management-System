import React from 'react';
import { Badge, Box, Flex, Heading, HStack, Icon, Image, Link, Text, VStack } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { LuArrowRight, LuUsers } from 'react-icons/lu';
import { getDepartmentImage, getMedicalIcon } from '../MedicalIcon';

const DepartmentCard = ({ department }) => {
  const IconComp = getMedicalIcon(department.icon);
  const imageSrc = department.imageUrl || getDepartmentImage(department.imageKey || department.slug);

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
      <Box position="relative" h="170px" bg="#EEF4FB" overflow="hidden">
        <Image
          src={imageSrc}
          alt={`${department.name} Department`}
          w="100%"
          h="100%"
          objectFit="cover"
        />
        {department.emergencySupport && (
          <Badge
            position="absolute"
            top="12px"
            right="12px"
            bg="#174B87"
            color="#FFFFFF"
            fontSize="11px"
            px="10px"
            py="3px"
            borderRadius="6px"
          >
            24/7 Support
          </Badge>
        )}
      </Box>

      <Flex p="20px" direction="column" justify="space-between" flex="1">
        <VStack align="flex-start" spacing="10px">
          <HStack spacing="10px">
            <Flex
              w="36px"
              h="36px"
              borderRadius="8px"
              bg="#E9F9FA"
              color="#079BA5"
              align="center"
              justify="center"
              flexShrink={0}
            >
              <Icon as={IconComp} w="18px" h="18px" />
            </Flex>
            <Heading as="h3" fontSize="18px" fontWeight="700" color="#172B3D">
              {department.name}
            </Heading>
          </HStack>

          <Text fontSize="14px" color="#64748B" lineHeight="1.6" noOfLines={3}>
            {department.shortDescription}
          </Text>
        </VStack>

        <HStack justify="space-between" align="center" pt="16px" mt="16px" borderTop="1px solid #E2E8F0">
          <HStack spacing="5px" fontSize="12px" fontWeight="600" color="#64748B">
            <Icon as={LuUsers} w="14px" h="14px" color="#079BA5" />
            <Text>{department.doctorCount ?? 0} Specialists</Text>
          </HStack>

          <Link
            as={RouterLink}
            to={`/departments/${encodeURIComponent(department.slug)}`}
            fontSize="13px"
            fontWeight="700"
            color="#174B87"
            _hover={{ color: '#079BA5', textDecoration: 'none' }}
          >
            <HStack spacing="4px">
              <Text>View Details</Text>
              <Icon as={LuArrowRight} w="14px" h="14px" />
            </HStack>
          </Link>
        </HStack>
      </Flex>
    </Box>
  );
};

export default DepartmentCard;

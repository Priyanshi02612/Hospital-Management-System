import React from 'react';
import { Box, Flex, Heading, HStack, Icon, Link, Text, VStack } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import { getMedicalIcon } from '../MedicalIcon';

const ServiceCard = ({ service }) => {
  const IconComp = getMedicalIcon(service.icon);

  return (
    <Box
      bg="#FFFFFF"
      border="1px solid #E2E8F0"
      borderRadius="12px"
      p="24px"
      boxShadow="0 2px 10px rgba(16, 43, 80, 0.04)"
      transition="all 0.2s ease"
      _hover={{
        transform: 'translateY(-3px)',
        boxShadow: '0 10px 24px rgba(16, 43, 80, 0.08)',
        borderColor: '#079BA5',
      }}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      h="100%"
    >
      <VStack align="flex-start" spacing="14px">
        <Flex
          w="48px"
          h="48px"
          borderRadius="10px"
          bg="#EEF4FB"
          color="#174B87"
          align="center"
          justify="center"
        >
          <Icon as={IconComp} w="24px" h="24px" />
        </Flex>

        <Box>
          <Heading as="h3" fontSize="18px" fontWeight="700" color="#172B3D" mb="8px">
            {service.title}
          </Heading>
          <Text fontSize="14px" color="#64748B" lineHeight="1.65" noOfLines={3}>
            {service.shortDescription}
          </Text>
        </Box>
      </VStack>

      <Link
        as={RouterLink}
        to={`/services/${encodeURIComponent(service.slug)}`}
        mt="18px"
        display="inline-flex"
        alignItems="center"
        fontSize="14px"
        fontWeight="700"
        color="#174B87"
        _hover={{ color: '#079BA5', textDecoration: 'none' }}
      >
        <HStack spacing="6px">
          <Text>Learn More</Text>
          <Icon as={LuArrowRight} w="15px" h="15px" />
        </HStack>
      </Link>
    </Box>
  );
};

export default ServiceCard;

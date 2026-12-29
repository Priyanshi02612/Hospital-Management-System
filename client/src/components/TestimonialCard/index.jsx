import React from 'react';
import { Avatar, Box, Flex, HStack, Icon, Text, VStack } from '@chakra-ui/react';
import { LuQuote, LuStar } from 'react-icons/lu';
import moment from 'moment';

const TestimonialCard = ({ testimonial }) => {
  const rating = Math.min(5, Math.max(1, testimonial.rating || 5));

  return (
    <Box
      bg="#FFFFFF"
      border="1px solid #E2E8F0"
      borderRadius="12px"
      p="24px"
      boxShadow="0 2px 10px rgba(16, 43, 80, 0.04)"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      h="100%"
    >
      <Box>
        <Flex justify="space-between" align="center" mb="14px">
          <HStack spacing="3px" aria-label={`Rated ${rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Icon
                key={idx}
                as={LuStar}
                w="16px"
                h="16px"
                color={idx < rating ? '#F59E0B' : '#CBD5E1'}
                fill={idx < rating ? '#F59E0B' : 'none'}
              />
            ))}
          </HStack>
          <Icon as={LuQuote} w="20px" h="20px" color="#D6E4F5" />
        </Flex>

        <Text fontSize="14px" color="#172B3D" lineHeight="1.7" mb="20px">
          &ldquo;{testimonial.feedback}&rdquo;
        </Text>
      </Box>

      <HStack spacing="12px" pt="14px" borderTop="1px solid #E2E8F0">
        <Avatar
          size="sm"
          name={testimonial.patientDisplayName}
          src={testimonial.avatarUrl || undefined}
          bg="#174B87"
          color="#FFFFFF"
        />
        <VStack align="flex-start" spacing="0">
          <Text fontSize="14px" fontWeight="700" color="#172B3D">
            {testimonial.patientDisplayName}
          </Text>
          <Text fontSize="12px" color="#64748B">
            {testimonial.department || 'Verified Patient'} &bull;{' '}
            {testimonial.visitDate ? moment(testimonial.visitDate).format('MMM YYYY') : ''}
          </Text>
        </VStack>
      </HStack>
    </Box>
  );
};

export default TestimonialCard;

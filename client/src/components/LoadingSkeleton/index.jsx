import React from 'react';
import { Box, SimpleGrid, Skeleton, SkeletonText, VStack } from '@chakra-ui/react';

const LoadingSkeleton = ({ count = 3, columns = { base: 1, md: 2, lg: 3 }, height = '240px' }) => {
  return (
    <SimpleGrid columns={columns} spacing="24px" w="100%">
      {Array.from({ length: count }).map((_, idx) => (
        <Box
          key={idx}
          bg="#FFFFFF"
          borderRadius="12px"
          border="1px solid #E2E8F0"
          p="20px"
        >
          <VStack align="stretch" spacing="14px">
            <Skeleton height={height === 'compact' ? '48px' : '120px'} borderRadius="8px" startColor="#EEF4FB" endColor="#E2E8F0" />
            <SkeletonText noOfLines={3} spacing="3" skeletonHeight="12px" startColor="#EEF4FB" endColor="#E2E8F0" />
          </VStack>
        </Box>
      ))}
    </SimpleGrid>
  );
};

export default LoadingSkeleton;

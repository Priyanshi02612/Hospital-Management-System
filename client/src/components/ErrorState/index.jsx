import React from 'react';
import { Button, Flex, Heading, Icon, Text } from '@chakra-ui/react';
import { LuAlertTriangle, LuRefreshCw } from 'react-icons/lu';

const ErrorState = ({
  title = 'Unable to load data',
  message = 'Something went wrong while communicating with the server. Please try again.',
  onRetry,
}) => {
  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      textAlign="center"
      bg="#FFFFFF"
      border="1px solid #FECACA"
      borderRadius="12px"
      p={{ base: '28px 20px', md: '40px 28px' }}
      w="100%"
    >
      <Flex
        w="52px"
        h="52px"
        borderRadius="full"
        bg="#FEF2F2"
        color="#DC2626"
        align="center"
        justify="center"
        mb="14px"
      >
        <Icon as={LuAlertTriangle} w="24px" h="24px" />
      </Flex>
      <Heading as="h3" fontSize="18px" fontWeight="700" color="#172B3D" mb="6px">
        {title}
      </Heading>
      <Text fontSize="14px" color="#64748B" maxW="440px" mb={onRetry ? '18px' : '0'}>
        {message}
      </Text>
      {onRetry && (
        <Button variant="outlineBlue" size="sm" leftIcon={<LuRefreshCw />} onClick={onRetry}>
          Try Again
        </Button>
      )}
    </Flex>
  );
};

export default ErrorState;

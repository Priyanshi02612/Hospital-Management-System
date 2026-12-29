import React from 'react';
import { Button, Flex, Heading, Icon, Text } from '@chakra-ui/react';
import { LuInbox } from 'react-icons/lu';

const EmptyState = ({
  icon = LuInbox,
  title = 'No records found',
  description = 'There are currently no items matching your criteria.',
  actionLabel,
  onAction,
}) => {
  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      textAlign="center"
      bg="#FFFFFF"
      border="1px solid #E2E8F0"
      borderRadius="12px"
      p={{ base: '32px 20px', md: '48px 32px' }}
      w="100%"
    >
      <Flex
        w="56px"
        h="56px"
        borderRadius="full"
        bg="#EEF4FB"
        color="#174B87"
        align="center"
        justify="center"
        mb="16px"
      >
        <Icon as={icon} w="26px" h="26px" />
      </Flex>
      <Heading as="h3" fontSize="18px" fontWeight="700" color="#172B3D" mb="6px">
        {title}
      </Heading>
      <Text fontSize="14px" color="#64748B" maxW="420px" mb={actionLabel ? '20px' : '0'}>
        {description}
      </Text>
      {actionLabel && onAction && (
        <Button variant="primaryBlue" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Flex>
  );
};

export default EmptyState;

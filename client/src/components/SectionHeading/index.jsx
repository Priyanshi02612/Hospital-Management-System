import React from 'react';
import { Box, Flex, Heading, Text, Button } from '@chakra-ui/react';
import { LuArrowRight } from 'react-icons/lu';

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  actionLabel,
  onAction,
}) => {
  const isCentered = align === 'center';

  return (
    <Flex
      direction={{ base: 'column', md: isCentered ? 'column' : 'row' }}
      align={{ base: isCentered ? 'center' : 'flex-start', md: isCentered ? 'center' : 'flex-end' }}
      justify="space-between"
      gap="16px"
      mb="32px"
      textAlign={isCentered ? 'center' : 'left'}
    >
      <Box maxW={isCentered ? '680px' : '640px'}>
        {eyebrow && (
          <Text
            fontSize="12px"
            fontWeight="700"
            textTransform="uppercase"
            letterSpacing="1.2px"
            color="#079BA5"
            mb="8px"
          >
            {eyebrow}
          </Text>
        )}
        <Heading
          as="h2"
          fontSize={{ base: '26px', md: '34px' }}
          fontWeight="800"
          color="#102B50"
          lineHeight="1.2"
          letterSpacing="-0.4px"
        >
          {title}
        </Heading>
        {subtitle && (
          <Text fontSize={{ base: '15px', md: '16px' }} color="#64748B" mt="10px" lineHeight="1.65">
            {subtitle}
          </Text>
        )}
      </Box>

      {actionLabel && onAction && (
        <Button
          variant="outlineBlue"
          size="md"
          rightIcon={<LuArrowRight />}
          onClick={onAction}
          flexShrink={0}
        >
          {actionLabel}
        </Button>
      )}
    </Flex>
  );
};

export default SectionHeading;

import React from 'react';
import { Badge, Box, Flex, Heading, HStack, Icon, Image, Link, Text, VStack } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { LuArrowRight, LuCalendar, LuClock } from 'react-icons/lu';
import moment from 'moment';
import { getDepartmentImage } from '../MedicalIcon';

const ArticleCard = ({ article }) => {
  const imageSrc = article.featuredImage || getDepartmentImage(article.category);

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
      <Box position="relative" h="190px" bg="#EEF4FB" overflow="hidden">
        <Image
          src={imageSrc}
          alt={article.title}
          w="100%"
          h="100%"
          objectFit="cover"
        />
        <Badge
          position="absolute"
          top="12px"
          left="12px"
          bg="#174B87"
          color="#FFFFFF"
          px="10px"
          py="3px"
          borderRadius="6px"
          fontSize="11px"
        >
          {article.category}
        </Badge>
      </Box>

      <Flex p="20px" direction="column" justify="space-between" flex="1">
        <VStack align="flex-start" spacing="10px">
          <HStack spacing="12px" fontSize="12px" color="#64748B">
            <HStack spacing="4px">
              <Icon as={LuCalendar} w="13px" h="13px" color="#079BA5" />
              <Text>{moment(article.publishedAt).format('MMM D, YYYY')}</Text>
            </HStack>
            <HStack spacing="4px">
              <Icon as={LuClock} w="13px" h="13px" color="#079BA5" />
              <Text>{article.readTimeMinutes || 4} min read</Text>
            </HStack>
          </HStack>

          <Heading as="h3" fontSize="17px" fontWeight="700" color="#172B3D" lineHeight="1.35" noOfLines={2}>
            {article.title}
          </Heading>

          <Text fontSize="14px" color="#64748B" lineHeight="1.6" noOfLines={3}>
            {article.summary}
          </Text>
        </VStack>

        <Link
          as={RouterLink}
          to={`/blog/${encodeURIComponent(article.slug)}`}
          mt="16px"
          display="inline-flex"
          alignItems="center"
          fontSize="14px"
          fontWeight="700"
          color="#174B87"
          _hover={{ color: '#079BA5', textDecoration: 'none' }}
        >
          <HStack spacing="6px">
            <Text>Read More</Text>
            <Icon as={LuArrowRight} w="15px" h="15px" />
          </HStack>
        </Link>
      </Flex>
    </Box>
  );
};

export default ArticleCard;

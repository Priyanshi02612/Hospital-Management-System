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
  List,
  ListItem,
  Text,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { LuCheckCircle2, LuArrowRight, LuClock } from 'react-icons/lu';
import { HospitalContext } from '../../context/HospitalContext';

const HealthPackageCard = ({ pkg, onBook }) => {
  const navigate = useNavigate();
  const { formatPrice } = useContext(HospitalContext);
  const isRecommended = Boolean(pkg?.isRecommended);

  return (
    <Box
      bg="#FFFFFF"
      border={isRecommended ? '2px solid #079BA5' : '1px solid #E2E8F0'}
      borderRadius="12px"
      p="24px"
      boxShadow={
        isRecommended
          ? '0 12px 28px rgba(7, 155, 165, 0.12)'
          : '0 2px 10px rgba(16, 43, 80, 0.04)'
      }
      position="relative"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      h="100%"
    >
      <Box>
        <HStack justify="space-between" align="center" mb="12px">
          <Badge bg="#EEF4FB" color="#174B87" px="10px" py="3px" borderRadius="6px" fontSize="11px">
            {pkg.category || 'Preventive Package'}
          </Badge>
          {isRecommended && (
            <Badge bg="#079BA5" color="#FFFFFF" px="10px" py="3px" borderRadius="6px" fontSize="11px">
              Recommended
            </Badge>
          )}
        </HStack>

        <Heading as="h3" fontSize="20px" fontWeight="800" color="#102B50" mb="8px">
          {pkg.name}
        </Heading>

        <Text fontSize="13px" fontWeight="600" color="#079BA5" mb="10px">
          Recommended for: {pkg.recommendedFor}
        </Text>

        <Text fontSize="14px" color="#64748B" lineHeight="1.6" mb="18px">
          {pkg.description}
        </Text>

        <HStack align="baseline" spacing="10px" mb="16px">
          <Text fontSize="30px" fontWeight="800" color="#174B87">
            {formatPrice(pkg.price)}
          </Text>
          {pkg.originalPrice && pkg.originalPrice > pkg.price && (
            <Text fontSize="15px" color="#94A3B8" textDecoration="line-through">
              {formatPrice(pkg.originalPrice)}
            </Text>
          )}
        </HStack>

        <HStack spacing="6px" fontSize="12px" color="#64748B" mb="16px">
          <Icon as={LuClock} color="#079BA5" w="14px" h="14px" />
          <Text>
            {pkg.duration} &bull; {pkg.includedTests?.length || 0} Tests Included
          </Text>
        </HStack>

        <Divider borderColor="#E2E8F0" mb="16px" />

        <List spacing="8px" mb="22px">
          {(pkg.includedTests || []).slice(0, 5).map((test, idx) => (
            <ListItem key={idx} display="flex" alignItems="flex-start" gap="8px" fontSize="13px" color="#172B3D">
              <Icon as={LuCheckCircle2} color="#16A34A" w="16px" h="16px" mt="2px" flexShrink={0} />
              <Text>{test}</Text>
            </ListItem>
          ))}
          {(pkg.includedTests?.length || 0) > 5 && (
            <ListItem fontSize="12px" fontWeight="600" color="#174B87" pl="24px">
              + {pkg.includedTests.length - 5} more diagnostic tests
            </ListItem>
          )}
        </List>
      </Box>

      <Flex direction="column" gap="8px">
        <Button
          variant={isRecommended ? 'secondaryTeal' : 'primaryBlue'}
          w="100%"
          h="42px"
          onClick={() => (onBook ? onBook(pkg) : navigate(`/packages/${encodeURIComponent(pkg.slug)}`))}
        >
          Book Now
        </Button>
        <Button
          variant="ghost"
          size="sm"
          color="#174B87"
          rightIcon={<LuArrowRight size={14} />}
          onClick={() => navigate(`/packages/${encodeURIComponent(pkg.slug)}`)}
        >
          View Full Test List
        </Button>
      </Flex>
    </Box>
  );
};

export default HealthPackageCard;

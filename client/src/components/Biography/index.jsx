import { Box, Flex, Image, Text, SimpleGrid, Icon, Badge, HStack } from '@chakra-ui/react';
import React from 'react';
import { FaHospitalUser, FaUserCheck, FaMicroscope, FaAward } from 'react-icons/fa';
import '../../index.css';

const Biography = ({ urlProps }) => {
  const highlights = [
    { icon: FaHospitalUser, title: 'Patient-Centered Care', desc: 'Customized treatment plans tailored for individual health goals.' },
    { icon: FaUserCheck, title: 'Certified Specialists', desc: 'Board-certified doctors with decades of combined clinical experience.' },
    { icon: FaMicroscope, title: 'Advanced Technology', desc: 'Cutting-edge diagnostic tools and modern medical equipment.' },
    { icon: FaAward, title: 'Accredited Quality', desc: 'Recognized nationally for excellence in healthcare and patient safety.' },
  ];

  return (
    <Flex
      py={{ base: '40px', lg: '60px' }}
      direction={{ base: 'column-reverse', lg: 'row' }}
      align="center"
      gap={{ base: '40px', lg: '60px' }}
    >
      <Box flex="1" position="relative" w="100%">
        <Box
          position="relative"
          borderRadius="24px"
          overflow="hidden"
          boxShadow="0 20px 40px rgba(0,0,0,0.1)"
          border="1px solid"
          borderColor="darkSlate.200"
        >
          <Image
            src={urlProps}
            alt="About ZeeCare"
            w="100%"
            h="auto"
            maxH="500px"
            objectFit="cover"
          />
        </Box>
      </Box>

      <Flex flex="1" direction="column" align={{ base: 'center', lg: 'flex-start' }}>
        <Badge colorScheme="teal" px="14px" py="6px" borderRadius="full" mb="12px" textTransform="uppercase" letterSpacing="1px" fontSize="12px">
          About ZeeCare Medical
        </Badge>

        <Text
          fontSize={{ base: '28px', md: '36px' }}
          fontWeight="800"
          color="darkSlate.900"
          letterSpacing="-0.5px"
          textAlign={{ base: 'center', lg: 'left' }}
          mb="16px"
        >
          Dedicated to Excellence in Patient Health & Wellness
        </Text>

        <Text
          fontSize="16px"
          color="darkSlate.600"
          lineHeight="1.7"
          textAlign={{ base: 'center', lg: 'left' }}
          mb="28px"
        >
          Founded with a vision to redefine healthcare standards, ZeeCare Medical Center brings together elite medical professionals, world-class facilities, and innovative clinical practices to deliver seamless, compassionate care.
        </Text>

        <SimpleGrid columns={{ base: 1, sm: 2 }} spacing="20px" w="100%">
          {highlights.map((item, idx) => (
            <HStack key={idx} spacing="14px" p="16px" bg="white" borderRadius="16px" border="1px solid" borderColor="darkSlate.200" boxShadow="sm">
              <Flex w="40px" h="40px" borderRadius="12px" bg="brand.50" align="center" justify="center" flexShrink={0}>
                <Icon as={item.icon} w="18px" h="18px" color="brand.600" />
              </Flex>
              <Box>
                <Text fontSize="15px" fontWeight="700" color="darkSlate.800">
                  {item.title}
                </Text>
                <Text fontSize="12px" color="darkSlate.500">
                  {item.desc}
                </Text>
              </Box>
            </HStack>
          ))}
        </SimpleGrid>
      </Flex>
    </Flex>
  );
};

export default Biography;

import React, { useContext } from 'react';
import {
  Box,
  Card,
  CardBody,
  Flex,
  Image,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
  HStack,
  Badge,
  Button,
  Icon,
} from '@chakra-ui/react';
import '../../index.css';
import noData from '../../assets/no_doctors.png';
import moment from 'moment';
import { DoctorContext } from '../../context/DoctorContext';
import { useNavigate } from 'react-router-dom';
import { FaUserPlus, FaEnvelope, FaPhone, FaCalendarAlt, FaIdCard, FaVenusMars } from 'react-icons/fa';

const Doctors = () => {
  const { doctors, fetchingDoctors } = useContext(DoctorContext);
  const navigate = useNavigate();

  return (
    <Box p={{ base: '20px', md: '36px' }} minH="100vh">
      <Flex justify="space-between" align="center" mb="24px" flexWrap="wrap" gap="16px">
        <Box>
          <Text fontSize={{ base: '24px', md: '32px' }} fontWeight="800" color="darkSlate.900">
            Registered Doctors
          </Text>
          <Text fontSize="14px" color="darkSlate.500">
            Manage hospital medical staff & specialist profiles
          </Text>
        </Box>

        <Button
          variant="gradientBrand"
          borderRadius="14px"
          leftIcon={<FaUserPlus />}
          onClick={() => navigate('/doctor/new')}
        >
          Add New Doctor
        </Button>
      </Flex>

      {fetchingDoctors ? (
        <Flex minH="350px" align="center" justify="center">
          <Spinner size="xl" color="brand.500" />
        </Flex>
      ) : doctors && doctors.length > 0 ? (
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="24px">
          {doctors.map((doctor, index) => (
            <Card
              key={doctor._id || index}
              borderRadius="24px"
              bg="white"
              border="1px solid"
              borderColor="darkSlate.200"
              boxShadow="0 10px 30px rgba(0, 0, 0, 0.05)"
              transition="all 0.3s ease"
              _hover={{
                transform: 'translateY(-4px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                borderColor: 'brand.300',
              }}
            >
              <CardBody p="24px">
                <VStack spacing="16px" align="center">
                  <Box position="relative">
                    <Image
                      src={doctor.doctorAvtar?.url}
                      alt={`Dr. ${doctor.firstname}`}
                      w="110px"
                      h="110px"
                      borderRadius="full"
                      objectFit="cover"
                      border="3px solid"
                      borderColor="brand.400"
                      boxShadow="md"
                    />
                    <Badge
                      position="absolute"
                      bottom="0"
                      right="0"
                      colorScheme="teal"
                      borderRadius="full"
                      px="8px"
                      py="2px"
                      fontSize="10px"
                    >
                      Active
                    </Badge>
                  </Box>

                  <VStack spacing="4px" textAlign="center">
                    <Text fontSize="18px" fontWeight="800" color="darkSlate.900">
                      Dr. {doctor.firstname} {doctor.lastname}
                    </Text>
                    <Badge colorScheme="cyan" borderRadius="8px" px="10px" py="2px" fontSize="12px" textTransform="capitalize">
                      {doctor.doctorDepartment}
                    </Badge>
                    <Text fontSize="15px" fontWeight="700" color="brand.600" pt="4px">
                      ₹{doctor.fees || 500} / Visit
                    </Text>
                  </VStack>

                  <VStack w="100%" spacing="8px" pt="12px" borderTop="1px solid" borderColor="darkSlate.100" fontSize="13px" color="darkSlate.600" align="stretch">
                    <HStack justify="space-between">
                      <HStack color="darkSlate.500">
                        <Icon as={FaEnvelope} />
                        <Text>Email:</Text>
                      </HStack>
                      <Text fontWeight="600" maxW="140px" isTruncated>{doctor.email}</Text>
                    </HStack>

                    <HStack justify="space-between">
                      <HStack color="darkSlate.500">
                        <Icon as={FaPhone} />
                        <Text>Phone:</Text>
                      </HStack>
                      <Text fontWeight="600">{doctor.phone}</Text>
                    </HStack>

                    <HStack justify="space-between">
                      <HStack color="darkSlate.500">
                        <Icon as={FaVenusMars} />
                        <Text>Gender:</Text>
                      </HStack>
                      <Text fontWeight="600" textTransform="capitalize">{doctor.gender}</Text>
                    </HStack>

                    <HStack justify="space-between">
                      <HStack color="darkSlate.500">
                        <Icon as={FaIdCard} />
                        <Text>NIC:</Text>
                      </HStack>
                      <Text fontWeight="600">{doctor.nic}</Text>
                    </HStack>
                  </VStack>
                </VStack>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      ) : (
        <Flex align="center" justify="center" direction="column" minH="350px">
          <Image src={noData} w="120px" mb="12px" opacity="0.7" />
          <Text fontSize="20px" color="darkSlate.800" fontWeight="700">
            No Doctors Found
          </Text>
        </Flex>
      )}
    </Box>
  );
};

export default Doctors;

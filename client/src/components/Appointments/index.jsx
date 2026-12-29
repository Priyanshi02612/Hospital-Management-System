import {
  Flex,
  Icon,
  Image,
  Spinner,
  Badge,
  Text,
  Button,
  VStack,
  HStack,
  Box,
} from '@chakra-ui/react';
import React from 'react';
import { FaFileInvoice, FaUserMd } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import noAppointments from '../../assets/no-data.png';

const Appointments = ({ appointments, fetchingAppointments }) => {
  const navigate = useNavigate();

  return (
    <Box>
      <Text fontSize="20px" fontWeight="800" color="darkSlate.900" mb="16px">
        My Scheduled Appointments
      </Text>

      {fetchingAppointments ? (
        <Flex align="center" justify="center" minH="250px">
          <Spinner size="lg" thickness="3px" color="brand.500" />
        </Flex>
      ) : appointments && appointments.length > 0 ? (
        <VStack spacing="14px" align="stretch">
          {appointments?.map((appointment, index) => (
            <HStack
              key={index}
              p="16px 20px"
              bg="darkSlate.50"
              borderRadius="16px"
              border="1px solid"
              borderColor="darkSlate.200"
              justify="space-between"
              flexWrap="wrap"
              spacing="16px"
              transition="all 0.2s"
              _hover={{ bg: 'white', boxShadow: 'md', borderColor: 'brand.300' }}
            >
              <HStack spacing="14px">
                <Flex w="40px" h="40px" bg="brand.50" borderRadius="12px" align="center" justify="center">
                  <Icon as={FaUserMd} color="brand.600" w="20px" h="20px" />
                </Flex>
                <Box>
                  <Text fontSize="16px" fontWeight="800" color="darkSlate.900">
                    Dr. {appointment.doctor.firstname} {appointment.doctor.lastname}
                  </Text>
                  <Text fontSize="13px" fontWeight="600" color="brand.600" textTransform="capitalize">
                    {appointment.department}
                  </Text>
                </Box>
              </HStack>

              <HStack spacing="16px">
                <Badge
                  colorScheme={appointment.status === 'Accepted' || appointment.isPaid ? 'emerald' : appointment.status === 'Rejected' ? 'red' : 'amber'}
                  px="12px"
                  py="6px"
                  borderRadius="full"
                  fontSize="12px"
                  fontWeight="700"
                >
                  {appointment.status || (appointment.isPaid ? 'Accepted' : 'Pending')}
                </Badge>

                <Button
                  size="sm"
                  variant="outlineBrand"
                  borderRadius="10px"
                  leftIcon={<Icon as={FaFileInvoice} />}
                  onClick={() => {
                    localStorage.setItem('isBooked', true);
                    localStorage.setItem(
                      'appointmentData',
                      JSON.stringify(appointment)
                    );
                    localStorage.setItem('appointmentId', appointment._id);
                    navigate(
                      `/doctor/${appointment.doctor.firstname}-${appointment.doctor.lastname}:${appointment.doctor.id}`
                    );
                  }}
                >
                  Details
                </Button>
              </HStack>
            </HStack>
          ))}
        </VStack>
      ) : (
        <Flex w="100%" align="center" justify="center" direction="column" py="40px">
          <Image src={noAppointments} w="140px" mb="12px" opacity="0.7" />
          <Text fontWeight="800" fontSize="18px" color="darkSlate.700" mb="4px">
            No Appointments Found
          </Text>
          <Text fontSize="13px" color="darkSlate.500">
            You haven&apos;t scheduled any doctor appointments yet.
          </Text>
        </Flex>
      )}
    </Box>
  );
};

export default Appointments;

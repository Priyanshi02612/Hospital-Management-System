import React, { useContext, useEffect, useState } from 'react';
import {
  Box,
  Flex,
  Image,
  Spinner,
  Text,
  useToast,
  SimpleGrid,
  HStack,
  VStack,
  Badge,
  Icon,
} from '@chakra-ui/react';
import doctorImage from '../../assets/doc.png';
import {
  DashboardHorizontalTable,
  DashboardVerticalTable,
} from '../../components';
import { UserService } from '../../service/user.service';
import { AuthContext } from '../../context/AuthContext';
import noData from '../../assets/no-data.png';
import { DoctorContext } from '../../context/DoctorContext';
import { FaCalendarCheck, FaUserMd, FaEnvelopeOpenText, FaClock } from 'react-icons/fa';

const Dashboard = () => {
  const isTabletSize = window.innerWidth <= 768;
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [fetchingAppointments, setFetchingAppointments] = useState(false);
  const { doctors, fetchingDoctors } = useContext(DoctorContext);
  const toast = useToast();

  useEffect(() => {
    const fetchAllAppointments = async () => {
      try {
        setFetchingAppointments(true);
        const response = await UserService.getAllAppointments();
        setAppointments(response.data);
      } catch (error) {
        console.error(error);
        toast({
          title: 'Error',
          description: 'Failed to fetch appointments',
          status: 'error',
          duration: 3000,
          isClosable: true,
          position: 'top-right',
        });
      } finally {
        setTimeout(() => {
          setFetchingAppointments(false);
        }, 800);
      }
    };

    fetchAllAppointments();
  }, []);

  const handleStatusUpdate = async (status, appointmentId) => {
    setAppointments((prevAppointments) =>
      prevAppointments.map((appointment) =>
        appointment._id === appointmentId
          ? { ...appointment, status: status }
          : appointment
      )
    );

    try {
      const response = await UserService.updateStatus(status, appointmentId);

      toast({
        title: response.message || 'Status updated',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } catch (error) {
      toast({
        title: error?.response?.data?.error || 'Failed to update status',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }
  };

  const pendingCount = appointments?.filter(a => a.status === 'pending' || !a.status)?.length || 0;

  return (
    <Box p={{ base: '20px', md: '36px' }} minH="100vh">
      <VStack spacing="24px" align="stretch">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          bg="white"
          borderRadius="24px"
          p={{ base: '20px', md: '28px' }}
          boxShadow="0 10px 30px rgba(0, 0, 0, 0.05)"
          border="1px solid"
          borderColor="darkSlate.200"
          align="center"
          justify="space-between"
          gap="24px"
        >
          <HStack spacing="20px">
            <Image
              src={doctorImage}
              w={{ base: '90px', md: '120px' }}
              h="auto"
              objectFit="contain"
            />
            <VStack align="flex-start" spacing="4px">
              <Badge colorScheme="teal" borderRadius="full" px="10px" py="2px" fontSize="11px">
                Portal Overview
              </Badge>
              <Text fontSize={{ base: '22px', md: '28px' }} fontWeight="800" color="darkSlate.900">
                Welcome back, {user?.firstname} {user?.lastname}!
              </Text>
              <Text fontSize="14px" color="darkSlate.500">
                Manage appointment requests, doctors, and patient communications from your dashboard.
              </Text>
            </VStack>
          </HStack>
        </Flex>

        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing="20px">
          <Box
            bg="white"
            p="20px"
            borderRadius="20px"
            border="1px solid"
            borderColor="darkSlate.200"
            boxShadow="0 10px 30px rgba(0, 0, 0, 0.04)"
          >
            <HStack justify="space-between" mb="12px">
              <Text fontSize="14px" fontWeight="700" color="darkSlate.500">
                Total Appointments
              </Text>
              <Flex w="40px" h="40px" bg="accent.50" borderRadius="12px" align="center" justify="center" color="accent.500">
                <Icon as={FaCalendarCheck} w="20px" h="20px" />
              </Flex>
            </HStack>
            {fetchingAppointments ? (
              <Spinner size="sm" color="brand.500" />
            ) : (
              <Text fontSize="32px" fontWeight="800" color="darkSlate.900">
                {appointments?.length || 0}
              </Text>
            )}
          </Box>

          <Box
            bg="white"
            p="20px"
            borderRadius="20px"
            border="1px solid"
            borderColor="darkSlate.200"
            boxShadow="0 10px 30px rgba(0, 0, 0, 0.04)"
          >
            <HStack justify="space-between" mb="12px">
              <Text fontSize="14px" fontWeight="700" color="darkSlate.500">
                Registered Doctors
              </Text>
              <Flex w="40px" h="40px" bg="brand.50" borderRadius="12px" align="center" justify="center" color="brand.500">
                <Icon as={FaUserMd} w="20px" h="20px" />
              </Flex>
            </HStack>
            {fetchingDoctors ? (
              <Spinner size="sm" color="brand.500" />
            ) : (
              <Text fontSize="32px" fontWeight="800" color="darkSlate.900">
                {doctors?.length || 0}
              </Text>
            )}
          </Box>

          <Box
            bg="white"
            p="20px"
            borderRadius="20px"
            border="1px solid"
            borderColor="darkSlate.200"
            boxShadow="0 10px 30px rgba(0, 0, 0, 0.04)"
          >
            <HStack justify="space-between" mb="12px">
              <Text fontSize="14px" fontWeight="700" color="darkSlate.500">
                Pending Approval
              </Text>
              <Flex w="40px" h="40px" bg="amber.50" borderRadius="12px" align="center" justify="center" color="amber.500">
                <Icon as={FaClock} w="20px" h="20px" />
              </Flex>
            </HStack>
            {fetchingAppointments ? (
              <Spinner size="sm" color="brand.500" />
            ) : (
              <Text fontSize="32px" fontWeight="800" color="amber.600">
                {pendingCount}
              </Text>
            )}
          </Box>
        </SimpleGrid>

        <Box
          bg="white"
          borderRadius="24px"
          p={{ base: '16px', md: '24px' }}
          boxShadow="0 10px 30px rgba(0, 0, 0, 0.05)"
          border="1px solid"
          borderColor="darkSlate.200"
        >
          <HStack justify="space-between" mb="16px">
            <Box>
              <Text fontSize="20px" fontWeight="800" color="darkSlate.900">
                Recent Appointments
              </Text>
              <Text fontSize="13px" color="darkSlate.500">
                Review and update patient booking statuses
              </Text>
            </Box>
          </HStack>

          {fetchingAppointments ? (
            <Flex minH="250px" align="center" justify="center">
              <Spinner size="lg" color="brand.500" />
            </Flex>
          ) : appointments && appointments.length > 0 ? (
            isTabletSize ? (
              <DashboardVerticalTable
                appointments={appointments}
                setAppointments={setAppointments}
                handleStatusUpdate={handleStatusUpdate}
              />
            ) : (
              <DashboardHorizontalTable
                appointments={appointments}
                setAppointments={setAppointments}
                handleStatusUpdate={handleStatusUpdate}
              />
            )
          ) : (
            <Flex align="center" justify="center" direction="column" py="40px">
              <Image src={noData} w="120px" mb="12px" opacity="0.7" />
              <Text fontSize="18px" fontWeight="700" color="darkSlate.700">
                No Appointments Recorded
              </Text>
            </Flex>
          )}
        </Box>
      </VStack>
    </Box>
  );
};

export default Dashboard;

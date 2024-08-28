import React, { useContext, useEffect, useState } from 'react';
import { Box, Flex, Image, Spinner, Text, useToast } from '@chakra-ui/react';
import doctorImage from '../../assets/doc.png';
import {
  DashboardHorizontalTable,
  DashboardVerticalTable,
} from '../../components';
import { UserService } from '../../service/user.service';
import { AuthContext } from '../../context/AuthContext';
import noData from '../../assets/no-data.png';
import { DoctorContext } from '../../context/DoctorContext';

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
          duration: 2000,
          isClosable: true,
        });
      } finally {
        setTimeout(() => {
          setFetchingAppointments(false);
        }, [1000]);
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
        title: response.message,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }
  };

  return (
    <Box
      p={{ base: '20px 20px 44px', md: '56px' }}
      h={{ base: 'auto', md: '100vh' }}
      overflow={{ base: 'auto', xl: 'hidden' }}
      position='relative'
    >
      <Flex gap='12px' flexDir={{ base: 'column', xl: 'row' }}>
        <Flex
          p={{ base: '20px 12px 0px', md: '20px 20px 0 20px' }}
          gap={{ base: '4px', md: '0' }}
          bg='#b7b3fc'
          alignItems={{ base: 'normal', md: 'center' }}
          flex='1'
          borderRadius='12px'
        >
          <Image
            src={doctorImage}
            w={{ base: '126px', md: '180px' }}
            objectFit='cover'
          />

          <Box>
            <Flex gap='4px' fontSize='28px' fontWeight='900' flexWrap='wrap'>
              <Text>Hello,</Text>

              <Text color='#205ca6'>
                {user?.firstname} {user?.lastname}
              </Text>
            </Flex>

            <Text>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facilis,
              nam molestias. Eaque molestiae ipsam commodi neque. Assumenda
              repellendus necessitatibus itaque.
            </Text>
          </Box>
        </Flex>

        <Flex gap='12px' flex='1' flexWrap='wrap'>
          <Flex
            p={{ base: '30px', lg: '20px' }}
            flexDir='column'
            justifyContent='center'
            w='fit-content'
            bg='#205ca6'
            color='white'
            fontWeight='900'
            fontSize='28px'
            borderRadius='12px'
            flex='1'
          >
            <Text>Total Appointments</Text>

            {fetchingAppointments ? (
              <Spinner
                size='sm'
                borderBottomColor='#3dacbe'
                borderLeftColor='#3dacbe'
              />
            ) : (
              <Text>{appointments?.length}</Text>
            )}
          </Flex>

          <Flex
            p={{ base: '30px', lg: '20px' }}
            flexDir='column'
            justifyContent='center'
            w='fit-content'
            bg='#ffffff'
            color='#3dacbe'
            fontWeight='900'
            fontSize='28px'
            borderRadius='12px'
            flex='1'
          >
            <Text>Registered Doctors</Text>

            {fetchingDoctors ? (
              <Spinner
                size='sm'
                borderBottomColor='#205ca6'
                borderLeftColor='#205ca6'
              />
            ) : (
              <Text>{doctors?.length}</Text>
            )}
          </Flex>
        </Flex>
      </Flex>

      {fetchingAppointments ? (
        <Flex
          h='60%'
          alignItems='center'
          justifyContent='center'
          display={{ base: 'none', md: 'flex' }}
        >
          <Spinner
            size='lg'
            borderBottomColor='#205ca6'
            borderLeftColor='#205ca6'
          />
        </Flex>
      ) : appointments ? (
        <Box
          mt='20px'
          bg='#ffffff'
          borderRadius='12px'
          p={{ base: '12px', md: '24px' }}
          position='sticky !important'
          top='12px'
        >
          <Text fontSize='24px' fontWeight='700'>
            Appointments
          </Text>

          {isTabletSize ? (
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
          )}
        </Box>
      ) : appointments?.length === 0 ? (
        <Flex
          alignItems='center'
          justifyContent='center'
          h='60%'
          flexDir='column'
        >
          <Image src={noData} />

          <Text fontSize='24px' color='#205ca6' fontWeight='600'>
            No Appointments found!
          </Text>
        </Flex>
      ) : null}
    </Box>
  );
};

export default Dashboard;

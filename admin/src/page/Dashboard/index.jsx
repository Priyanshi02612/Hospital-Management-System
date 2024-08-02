import React, { useContext, useEffect, useState } from 'react';
import { Box, Flex, Image, Text, useToast } from '@chakra-ui/react';
import doctorImage from '../../assets/doc.png';
import {
  DashboardHorizontalTable,
  DashboardVerticalTable,
} from '../../components';
import { UserService } from '../../service/user.service';
import { AuthContext } from '../../context/AuthContext';

const Dashboard = () => {
  const isTabletSize = window.innerWidth <= 768;
  const { user, token } = useContext(AuthContext);
  const [appointments, setAppointments] = useState();
  const [status, setStatus] = useState('');

  const toast = useToast();

  useEffect(() => {
    const fetchAllAppointments = async () => {
      try {
        const response = await UserService.getAllAppointments(token);
        setAppointments(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAllAppointments();
  }, [status]);

  const handleStatusUpdate = async (status, appointmentId) => {
    setStatus(status);

    try {
      const response = await UserService.updateStatus(
        token,
        status,
        appointmentId
      );
      toast({
        title: response.message,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: error.response.data.message,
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

            <Text>{appointments?.length}</Text>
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

            <Text>5</Text>
          </Flex>
        </Flex>
      </Flex>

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
            handleStatusUpdate={handleStatusUpdate}
          />
        ) : (
          <DashboardHorizontalTable
            appointments={appointments}
            handleStatusUpdate={handleStatusUpdate}
          />
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;

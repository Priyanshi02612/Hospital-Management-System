import React from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';
import doctorImage from '../../assets/doc.png';
import {
  DashboardHorizontalTable,
  DashboardVerticalTable,
} from '../../components';

const Dashboard = () => {
  const isTabletSize = window.innerWidth <= 768;

  return (
    <Box p={{ base: '20px 20px 44px', md: '56px' }} h='100%' overflow='auto'>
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
            w={{ base: '140px', md: '180px' }}
            objectFit='cover'
          />

          <Box>
            <Flex gap='4px' fontSize='28px' fontWeight='900' flexWrap='wrap'>
              <Text>Hello,</Text>

              <Text color='#205ca6'>Doctor!</Text>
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

            <Text>100</Text>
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
      >
        <Text fontSize='24px' fontWeight='700'>
          Appointments
        </Text>

        {isTabletSize ? (
          <DashboardVerticalTable />
        ) : (
          <DashboardHorizontalTable />
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;

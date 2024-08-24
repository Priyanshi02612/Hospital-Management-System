import {
  Box,
  Button,
  Flex,
  Image,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Tr,
} from '@chakra-ui/react';
import React, { useContext } from 'react';
import bookedImage from '../../assets/booked.png';
import { useNavigate } from 'react-router';
import moment from 'moment';
import { AppointmentContext } from '../../context/AppointmentContext';

const BookingSuccessPage = () => {
  const navigate = useNavigate();
  const { appointmentData } = useContext(AppointmentContext);

  return (
    <Flex
      flexDir='column'
      alignItems='center'
      justifyContent='center'
      gap='20px'
      p={{ base: '80px 40px', lg: '100px' }}
    >
      <Image src={bookedImage} w={{ base: '80px', lg: '150px' }} />

      <Box>
        <Text
          textAlign='center'
          fontWeight='900'
          fontSize={{ base: '28px', lg: '32px' }}
          color='#205ca6'
        >
          Your appointment booked successfully!
        </Text>

        <Text
          textAlign='center'
          fontSize={{ base: '20px', lg: '24px' }}
          color='#6b6b6b'
        >
          We have sent your booking information to your email address.
        </Text>
      </Box>

      <Button
        borderRadius='20px'
        border='none'
        fontWeight='bold'
        fontSize='20px'
        letterSpacing='2px'
        bg='#282828'
        color='white'
        _hover={{
          bg: 'black',
        }}
        onClick={() => {
          navigate('/');
          localStorage.removeItem('appointmentData');
          localStorage.removeItem('appointmentId');
          localStorage.removeItem('department');
        }}
      >
        Continue
      </Button>

      <TableContainer>
        <Table>
          <Tbody>
            <Tr>
              <Th>Doctor:</Th>
              <Td>
                {` ${appointmentData.doctor.firstname} ${appointmentData.doctor.lastname}`}
              </Td>
            </Tr>

            <Tr>
              <Th>Date:</Th>
              <Td>{moment(appointmentData.appointmentDate).format('L')}</Td>
            </Tr>

            <Tr>
              <Th>Patient:</Th>
              <Td>
                {appointmentData.firstname} {appointmentData.lastname}
              </Td>
            </Tr>
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  );
};

export default BookingSuccessPage;

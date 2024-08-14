import {
  Card,
  CardBody,
  CardHeader,
  Flex,
  SimpleGrid,
  Spinner,
  Tag,
  Text,
} from '@chakra-ui/react';
import React from 'react';
import { useNavigate } from 'react-router';

const Appointments = ({ appointments, fetchingAppointments }) => {
  const navigate = useNavigate();

  return (
    <Card boxShadow='lg' border='1px solid' borderColor='#cccccc'>
      <CardHeader
        borderBottom='1px solid'
        borderBottomColor='#cccccc'
        fontSize='24px'
        fontWeight='700'
      >
        My Appointments
      </CardHeader>

      {fetchingAppointments ? (
        <Flex alignItems='center' justifyContent='center' minH='300px'>
          <Spinner
            size='lg'
            borderBottomColor='#205ca6'
            borderLeftColor='#205ca6'
          />
        </Flex>
      ) : (
        <CardBody minH='300px'>
          <Flex flexDir='column' gap='20px'>
            {appointments?.map((appointment, index) => (
              <SimpleGrid
                key={index}
                columns={{ base: '1', lg: '5' }}
                spacing='1'
                bg='#f3f3f3'
                p='12px'
                borderRadius='12px'
                justifyItems='center'
              >
                <Text>{index + 1}</Text>
                <Text>
                  {appointment.doctor.firstname} {appointment.doctor.lastname}
                </Text>
                <Text>{appointment.department}</Text>
                <Tag
                  colorScheme={appointment.isPaid ? 'red' : 'green'}
                  cursor={appointment.isPaid ? 'default' : 'pointer'}
                  w='fit-content'
                  whiteSpace='nowrap'
                >
                  <Text fontSize='18px' fontWeight='600' letterSpacing='2px'>
                    {appointment.isPaid ? 'Confirmed' : 'Awaiting Payment'}
                  </Text>
                </Tag>

                <Text
                  fontWeight='600'
                  cursor='pointer'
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
                  Doctor's Details
                </Text>
              </SimpleGrid>
            ))}
          </Flex>
        </CardBody>
      )}
    </Card>
  );
};

export default Appointments;

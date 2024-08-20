import {
  Card,
  CardBody,
  CardHeader,
  Flex,
  Icon,
  Image,
  SimpleGrid,
  Spinner,
  Tag,
  Text,
} from '@chakra-ui/react';
import React from 'react';
import { FcSurvey } from 'react-icons/fc';
import { useNavigate } from 'react-router';
import noAppointments from '../../assets/no-data.png';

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
      ) : appointments ? (
        <CardBody
          maxH='490px !important'
          overflow='auto'
          style={{ scrollbarWidth: 'thin' }}
        >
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
                <Text display={{ base: 'none', lg: 'block' }}>{index + 1}</Text>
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
                    {appointment.isPaid ? 'Booked' : 'Pending'}
                  </Text>
                </Tag>

                <Flex alignItems='center' fontWeight='600'>
                  <Icon
                    as={FcSurvey}
                    w='32px'
                    h='32px'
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
                  />

                  <Text display={{ base: 'block', lg: 'none', xl: 'block' }}>
                    Details
                  </Text>
                </Flex>
              </SimpleGrid>
            ))}
          </Flex>
        </CardBody>
      ) : (
        <Flex w='100%' alignItems='center' flexDir='column' p='20px'>
          <Image src={noAppointments} w='200px' />

          <Text
            fontWeight='900'
            fontSize={{ base: '28px', lg: '32px' }}
            color='#5868b0'
          >
            No Appointments!
          </Text>
        </Flex>
      )}
    </Card>
  );
};

export default Appointments;

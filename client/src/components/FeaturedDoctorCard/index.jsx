import React from 'react';
import { Button, Card, CardBody, Flex, Image, Text } from '@chakra-ui/react';

const FeaturedDoctorCard = ({
  doctor,
  gettingAppointment,
  handleGetPatientDetails,
}) => {
  return (
    <Card
      p='20px'
      w='fit-content'
      borderRadius='10px'
      border='1px solid'
      borderColor='#e3e8ee'
    >
      <Flex
        flexDir={{ base: 'column', lg: 'row' }}
        alignItems='center'
        justifyContent='center'
      >
        <Image
          src={doctor.doctorAvtar.url}
          w='150px'
          h='170px'
          p='2px'
          outline='3px solid'
          outlineColor='#3dacbe'
          objectFit='cover'
          _hover={{
            outlineColor: '#205ca6',
            padding: '4px',
          }}
          boxShadow='xl'
        />
        <CardBody>
          <Text fontWeight='800'>
            Dr. {doctor.firstname} {doctor.lastname}
          </Text>

          <Text fontWeight='600' color='#7f8d95'>
            {doctor.doctorDepartment}
          </Text>

          <Text fontWeight='600' color='#7f8d95'>
            NIC: {doctor.nic}
          </Text>

          <Text>{doctor.email}</Text>

          <Text>+91 {doctor.phone}</Text>

          <Button
            mt='12px'
            size='sm'
            border='none'
            fontWeight='bold'
            fontSize='18px'
            letterSpacing='2px'
            bg='#205ca6'
            color='white'
            _hover={{
              bg: '#1a60ac',
            }}
            isLoading={gettingAppointment}
            onClick={() =>
              handleGetPatientDetails(
                doctor._id,
                doctor.firstname,
                doctor.lastname,
                doctor.doctorDepartment,
                doctor.fees
              )
            }
          >
            Get Appointment
          </Button>
        </CardBody>
      </Flex>
    </Card>
  );
};

export default FeaturedDoctorCard;

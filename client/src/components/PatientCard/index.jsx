import { Box, Button, Card, Divider, Flex, Text } from '@chakra-ui/react';
import React, { useState } from 'react';
import { AppointmentService } from '../../services/appointment.service';
import PatientModal from '../PatientModal';

const PatientCard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const appointmentData = JSON.parse(localStorage.getItem('appointmentData'));

  const appointmentId = '';

  const handleUpdatePatient = async () => {
    try {
      const response = await AppointmentService.updatePatient(
        appointmentData,
        appointmentId
      );

      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Card
      mt='20px'
      p='20px'
      borderRadius='10px'
      border='1px solid'
      borderColor='#e3e8ee'
      h='fit-content'
    >
      <Text fontSize='24px'>Patient Details</Text>

      <Divider opacity='1' />

      <Flex gap='8px' mt='12px' fontSize='18px'>
        <Text>Patient name:</Text>

        <Text>
          {`${appointmentData.firstname} ${appointmentData.lastname}`}
        </Text>
      </Flex>

      <Flex gap='8px' fontSize='18px'>
        <Text>Phone:</Text>

        <Text>{appointmentData.phone}</Text>
      </Flex>

      <Flex gap='8px' fontSize='18px'>
        <Text>Email:</Text>

        <Text>{appointmentData.email}</Text>
      </Flex>

      <Text mt='12px' textAlign='end' color='#205ca6' fontWeight='600'>
        Update patient details
      </Text>

      <Box textAlign='end'>
        <Button
          size='sm'
          w='fit-content'
          border='none'
          fontWeight='bold'
          fontSize='18px'
          letterSpacing='2px'
          bg='#205ca6'
          color='white'
          _hover={{
            bg: '#3dacbe',
          }}
          onClick={() => setIsModalOpen(true)}
        >
          Update
        </Button>
      </Box>

      <PatientModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        handleSavePatient={handleUpdatePatient}
      />
    </Card>
  );
};

export default PatientCard;

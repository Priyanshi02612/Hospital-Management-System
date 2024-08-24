import {
  Box,
  Button,
  Card,
  Divider,
  Flex,
  Text,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useState } from 'react';
import { AppointmentService } from '../../services/appointment.service';
import PatientModal from '../PatientModal';
import { AppointmentContext } from '../../context/AppointmentContext';

const PatientCard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { appointmentData, appointmentId, setAppointmentData } =
    useContext(AppointmentContext);

  const toast = useToast();

  const handleUpdatePatient = async () => {
    try {
      const response = await AppointmentService.updatePatient(
        appointmentData,
        appointmentId
      );

      setAppointmentData(response.data);
      localStorage.setItem('appointmentData', JSON.stringify(appointmentData));

      toast({
        title: response.message,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
      setIsModalOpen(false);
    } catch (error) {
      console.log(error);
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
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

        <Text whiteSpace='break-spaces'>{appointmentData.email}</Text>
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

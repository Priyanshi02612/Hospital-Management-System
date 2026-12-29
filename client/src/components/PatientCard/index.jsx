import {
  Button,
  Card,
  Divider,
  Text,
  useToast,
  VStack,
  HStack,
  Icon,
} from '@chakra-ui/react';
import React, { useContext, useState } from 'react';
import { AppointmentService } from '../../services/appointment.service';
import PatientModal from '../PatientModal';
import { AppointmentContext } from '../../context/AppointmentContext';
import { FaUser, FaPhone, FaEnvelope, FaEdit } from 'react-icons/fa';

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
        title: response.message || 'Patient details updated',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
      setIsModalOpen(false);
    } catch (error) {
      console.log(error);
      toast({
        title: error?.response?.data?.error || 'Update failed',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }
  };

  return (
    <Card
      mt="20px"
      p="24px"
      borderRadius="24px"
      bg="white"
      border="1px solid"
      borderColor="darkSlate.200"
      boxShadow="0 10px 30px rgba(0,0,0,0.05)"
    >
      <VStack spacing="16px" align="stretch">
        <HStack justify="space-between" align="center">
          <Text fontSize="18px" fontWeight="800" color="darkSlate.900">
            Registered Patient Details
          </Text>
          <Button
            size="sm"
            variant="outlineBrand"
            borderRadius="10px"
            leftIcon={<FaEdit />}
            onClick={() => setIsModalOpen(true)}
          >
            Edit
          </Button>
        </HStack>

        <Divider borderColor="darkSlate.200" />

        <VStack spacing="10px" fontSize="14px" color="darkSlate.700" align="stretch">
          <HStack justify="space-between">
            <HStack color="darkSlate.500">
              <Icon as={FaUser} color="brand.500" />
              <Text>Patient Name:</Text>
            </HStack>
            <Text fontWeight="700">{appointmentData.firstname} {appointmentData.lastname}</Text>
          </HStack>

          <HStack justify="space-between">
            <HStack color="darkSlate.500">
              <Icon as={FaPhone} color="brand.500" />
              <Text>Phone:</Text>
            </HStack>
            <Text fontWeight="700">{appointmentData.phone}</Text>
          </HStack>

          <HStack justify="space-between">
            <HStack color="darkSlate.500">
              <Icon as={FaEnvelope} color="brand.500" />
              <Text>Email:</Text>
            </HStack>
            <Text fontWeight="700">{appointmentData.email}</Text>
          </HStack>
        </VStack>
      </VStack>

      <PatientModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        handleSavePatient={handleUpdatePatient}
      />
    </Card>
  );
};

export default PatientCard;

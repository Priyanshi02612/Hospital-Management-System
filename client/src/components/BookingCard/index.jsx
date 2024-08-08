import {
  Box,
  Button,
  Card,
  Checkbox,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Text,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import { AppointmentService } from '../../services/appointment.service';
import { AuthContext } from '../../context/AuthContext';

const BookingCard = ({ appointmentData, doctor }) => {
  const [appointmentDate, setAppointmentDate] = useState(
    appointmentData ? appointmentData.appointmentDate : ''
  );

  const [hasVisited, setHasVisited] = useState(
    appointmentData ? appointmentData.hasVisited : false
  );

  const [appointmentDetails, setDepartmentDetails] = useState(
    appointmentData || {}
  );

  const toast = useToast();
  const [bookingAppointment, setBookingAppointment] = useState(false);

  const fees = 200;

  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (!appointmentData) {
      setDepartmentDetails({
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        dob: user.dob,
        nic: user.nic,
        department: doctor.doctorDepartment,
        doctor_firstname: doctor.firstname,
        doctor_lastname: doctor.lastname,
        hasVisited: hasVisited,
        appointmentDate: appointmentDate,
      });
    }
  }, [appointmentDate, hasVisited]);

  const handleBookAppointment = async () => {
    if (!appointmentDate) {
      return toast({
        title: 'Please select a appointment date.',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

    const date = new Date(appointmentDate);
    const now = new Date();

    if (date.getTime() - now.getTime() < 0) {
      return toast({
        title: 'Appointment date cannot be in the past',
        status: 'warning',
        duration: 2000,
        isClosable: true,
      });
    }

    try {
      setBookingAppointment(true);

      const response = await AppointmentService.postAppointment(
        appointmentDetails
      );

      if (response.success === true) {
        toast({
          title: response.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });
      }
    } catch (error) {
      console.log(error);
      toast({
        title: error.response.data.message,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setBookingAppointment(false);
    }
  };

  return (
    <Card
      flex='1'
      p='20px'
      borderRadius='10px'
      border='1px solid'
      borderColor='#e3e8ee'
      h='fit-content'
    >
      <Text fontSize='24px'>Book Appointment</Text>

      <Divider opacity='1' />

      <FormControl>
        <FormLabel>Select a Date:</FormLabel>

        <Input
          type='date'
          value={appointmentDate}
          onChange={(e) => setAppointmentDate(e.target.value)}
        />

        <Checkbox
          alignItems='center'
          isChecked={hasVisited}
          onChange={(e) => setHasVisited(e.target.checked)}
        >
          Have you visited before?
        </Checkbox>
      </FormControl>

      <Flex
        gap='8px'
        justifyContent='end'
        mt='20px'
        color='#205ca6'
        fontWeight='600'
      >
        <Text>Consultation fees:</Text>

        <Text>₹{fees}</Text>
      </Flex>

      <Box textAlign='end'>
        <Button
          mt='12px'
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
          isLoading={bookingAppointment}
          onClick={handleBookAppointment}
        >
          Book Now
        </Button>
      </Box>
    </Card>
  );
};

export default BookingCard;

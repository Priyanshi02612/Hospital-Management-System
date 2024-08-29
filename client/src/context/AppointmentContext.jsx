import React, { createContext, useContext, useState } from 'react';
import { useToast } from '@chakra-ui/react';
import { AppointmentService } from '../services/appointment.service';
import { AuthContext } from './AuthContext';

export const AppointmentContext = createContext();

const AppointmentProvider = ({ children }) => {
  const [appointmentData, setAppointmentData] = useState(
    JSON.parse(localStorage.getItem('appointmentData')) || {
      firstname: '',
      lastname: '',
      email: '',
      phone: '',
      gender: '',
      dob: '',
      nic: '',
      appointmentDate: '',
      department: '',
      doctor: {
        firstname: '',
        lastname: '',
        id: '',
      },
      hasVisited: false,
      address: '',
      consultation: 0,
    }
  );

  const { user } = useContext(AuthContext);

  const [gettingAppointment, setGettingAppointment] = useState(false);

  const toast = useToast();

  const [appointmentId, setAppointmentId] = useState(
    localStorage.getItem('appointmentId') || ''
  );
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const handleBookAppointment = async () => {
    try {
      setGettingAppointment(true);

      const response = await AppointmentService.postAppointment(
        appointmentData,
        user._id
      );

      setAppointmentData(response.data);
      localStorage.setItem('appointmentData', JSON.stringify(appointmentData));

      setAppointmentId(response.data._id);
      localStorage.setItem('appointmentId', response.data._id);

      toast({
        title: response.message,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.log(error);
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setGettingAppointment(false);
    }
  };

  return (
    <AppointmentContext.Provider
      value={{
        handleBookAppointment,
        isLoginModalOpen,
        setIsLoginModalOpen,
        appointmentData,
        setAppointmentData,
        gettingAppointment,
        setGettingAppointment,
        appointmentId,
        setAppointmentId,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

export default AppointmentProvider;

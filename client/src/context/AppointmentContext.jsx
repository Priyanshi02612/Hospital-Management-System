import React, { createContext, useContext, useState } from 'react';
import { useToast } from '@chakra-ui/react';
import { AppointmentService } from '../services/appointment.service';
import { AuthContext } from './AuthContext';

export const AppointmentContext = createContext();

const AppointmentProvider = ({ children }) => {
  const [appointmentData, setAppointmentData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    gender: '',
    dob: '',
    nic: '',
    appointmentDate: '',
    department: '',
    doctor_firstname: '',
    doctor_lastname: '',
    doctor_id: '',
    hasVisited: false,
    address: '',
  });

  const { token, user } = useContext(AuthContext);

  const [gettingAppointment, setGettingAppointment] = useState(false);

  const toast = useToast();

  const [appointmentId, setAppointmentId] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const handleBookAppointment = async () => {
    if (!token) {
      setGettingAppointment(true);
      setIsLoginModalOpen(true);
      return;
    }

    try {
      setGettingAppointment(true);

      const response = await AppointmentService.postAppointment(
        appointmentData,
        user._id
      );

      localStorage.setItem('appointmentData', JSON.stringify(appointmentData));
      localStorage.setItem('appointmentId', response.data._id);
      setAppointmentId(response.data._id);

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

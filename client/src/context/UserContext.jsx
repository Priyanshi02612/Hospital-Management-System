import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';
import { useDisclosure, useToast } from '@chakra-ui/react';

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [doctors, setDoctors] = useState([]);
  const [department, setDepartment] = useState(
    localStorage.getItem('department') || ''
  );
  const [gender, setGender] = useState(localStorage.getItem('gender') || '');
  const [fetchingDoctors, setFetchingDoctors] = useState(false);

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

  const [gettingAppointment, setGettingAppointment] = useState(false);

  const toast = useToast();

  const { onOpen } = useDisclosure();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setFetchingDoctors(true);

        if (department === 'all' && gender === '') {
          const response = await UserService.getAllDoctors();
          setDoctors(response.data);
        } else {
          const response = await UserService.getDoctorsByDepartment(
            department,
            gender
          );
          setDoctors(response.data);
        }
      } catch (error) {
        setDoctors();
      } finally {
        setTimeout(() => {
          setFetchingDoctors(false);
        }, [500]);
      }
    };

    if (department || gender) {
      fetchDoctors();
    }
  }, [department, gender]);

  const handleBookAppointment = async (token, appointmentDate) => {
    if (!token) {
      setGettingAppointment(true);
      setIsLoginModalOpen(true);
      return;
    }

    const requiredFields = [
      'firstname',
      'lastname',
      'email',
      'phone',
      'gender',
      'dob',
      'nic',
      'appointmentDate',
      'department',
      'doctor_firstname',
      'doctor_lastname',
    ];

    const missingFields = requiredFields.filter(
      (field) => !appointmentData[field]
    );

    if (missingFields.length > 0) {
      return toast({
        title: 'All fields are required.',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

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
      onOpen();
      setGettingAppointment(true);

      const response = await AppointmentService.postAppointment(
        appointmentData,
        user._id
      );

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
    <UserContext.Provider
      value={{
        doctors,
        department,
        setDepartment,
        gender,
        setGender,
        fetchingDoctors,
        handleBookAppointment,
        isLoginModalOpen,
        setIsLoginModalOpen,
        appointmentData,
        setAppointmentData,
        gettingAppointment,
        setGettingAppointment,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;

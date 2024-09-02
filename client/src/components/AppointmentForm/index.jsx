import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import { UserService } from '../../services/user.service';
import LoginModal from '../LoginModal';
import { useNavigate } from 'react-router';
import { AppointmentContext } from '../../context/AppointmentContext';
import { AuthContext } from '../../context/AuthContext';

const departments = [
  'pediatrics',
  'orthopedics',
  'cardiology',
  'neurology',
  'oncology',
  'radiology',
  'physical Therapy',
  'dermatology',
  'ent',
];

const AppointmentForm = () => {
  const {
    handleBookAppointment,
    isLoginModalOpen,
    setIsLoginModalOpen,
    gettingAppointment,
    setGettingAppointment,
    appointmentData,
    setAppointmentData,
  } = useContext(AppointmentContext);
  const { token } = useContext(AuthContext);

  const toast = useToast();
  const [doctors, setDoctors] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllDoctors = async () => {
      try {
        const response = await UserService.getAllDoctors();
        setDoctors(response.data);
      } catch (error) {
        toast({
          title: error.response.data.message,
          status: 'error',
          duration: 2000,
          isClosable: true,
        });
      }
    };

    fetchAllDoctors();
  }, []);

  const handleGetAppointment = async () => {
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

    if (
      appointmentData.doctor.firstname === '' ||
      appointmentData.doctor.lastname === ''
    ) {
      return toast({
        title: 'Doctor details are missing!',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

    const date = new Date(appointmentData.appointmentDate);
    const now = new Date();

    if (date.getTime() - now.getTime() < 0) {
      return toast({
        title: 'Appointment date cannot be in the past',
        status: 'warning',
        duration: 2000,
        isClosable: true,
      });
    }

    handleBookAppointment();

    navigate(
      `/doctor/${appointmentData.doctor.firstname}-${appointmentData.doctor.lastname}:${appointmentData.doctor.id}`
    );
  };

  return (
    <>
      <Box flex='1'>
        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl position='relative' px='12px'>
            <FormLabel htmlFor='fname' fontSize='20px'>
              First name
            </FormLabel>

            <Input
              type='text'
              id='fname'
              borderColor='#7f8d96'
              value={appointmentData.firstname}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  firstname: e.target.value,
                })
              }
            />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='lname' fontSize='20px'>
              Last name
            </FormLabel>

            <Input
              type='text'
              id='lname'
              borderColor='#7f8d96'
              value={appointmentData.lastname}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  lastname: e.target.value,
                })
              }
            />
          </FormControl>
        </Flex>

        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl px='12px'>
            <FormLabel htmlFor='email' fontSize='20px'>
              Email
            </FormLabel>

            <Input
              type='text'
              id='email'
              borderColor='#7f8d96'
              value={appointmentData.email}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  email: e.target.value,
                })
              }
            />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='phone' fontSize='20px'>
              Phone
            </FormLabel>

            <Input
              type='text'
              id='phone'
              borderColor='#7f8d96'
              value={appointmentData.phone}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  phone: e.target.value,
                })
              }
            />
          </FormControl>
        </Flex>

        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl px='12px'>
            <FormLabel htmlFor='nic' fontSize='20px'>
              NIC
            </FormLabel>

            <Input
              type='text'
              id='nic'
              borderColor='#7f8d96'
              value={appointmentData.nic}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  nic: e.target.value,
                })
              }
            />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='dob' fontSize='20px'>
              Date of Birth
            </FormLabel>

            <Input
              type='date'
              id='dob'
              borderColor='#7f8d96'
              value={
                appointmentData?.dob ? appointmentData.dob.split('T')[0] : ''
              }
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  dob: e.target.value,
                })
              }
            />
          </FormControl>
        </Flex>

        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl px='12px'>
            <FormLabel htmlFor='gender' fontSize='20px'>
              Gender
            </FormLabel>

            <Select
              value={appointmentData.gender}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  gender: e.target.value,
                })
              }
            >
              <option value=''>Select gender</option>
              <option value='male'>Male</option>
              <option value='female'>Female</option>
            </Select>
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='appointmentDate' fontSize='20px'>
              Appointment date
            </FormLabel>

            <Input
              type='date'
              id='appointmentDate'
              borderColor='#7f8d96'
              value={appointmentData.appointmentDate}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  appointmentDate: new Date(e.target.value).toISOString(),
                })
              }
            />
          </FormControl>
        </Flex>

        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl px='12px'>
            <FormLabel htmlFor='department' fontSize='20px'>
              Department
            </FormLabel>

            <Select
              value={appointmentData.department}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  department: e.target.value,
                })
              }
            >
              <option value=''>Select department</option>
              {departments.map((department, index) => (
                <option value={department} key={index}>
                  {department}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='doctor' fontSize='20px'>
              Doctor
            </FormLabel>

            <Select
              value={`${appointmentData.doctor.id} ${appointmentData.doctor.firstname} ${appointmentData.doctor.lastname} ${appointmentData.consultation}`}
              onChange={(e) => {
                const [id, firstName, lastName, fees] =
                  e.target.value.split(' ');

                setAppointmentData({
                  ...appointmentData,
                  doctor: {
                    ...appointmentData.doctor,
                    firstname: firstName,
                    lastname: lastName,
                    id: id,
                  },
                  consultation: fees,
                });
              }}
              disabled={!appointmentData.department}
            >
              <option value=''>Select doctor</option>
              {doctors
                ?.filter(
                  (doctor) =>
                    doctor.doctorDepartment === appointmentData.department
                )
                .map((doctor, index) => (
                  <option
                    value={`${doctor._id} ${doctor.firstname} ${doctor.lastname} ${doctor.fees}`}
                    key={index}
                  >
                    {` Dr. ${doctor.firstname} ${doctor.lastname} `}
                  </option>
                ))}
            </Select>
          </FormControl>
        </Flex>

        <FormControl px='12px'>
          <FormLabel htmlFor='address' fontSize='20px'>
            Address
          </FormLabel>

          <Textarea
            id='address'
            borderColor='#7f8d96'
            value={appointmentData.address}
            onChange={(e) =>
              setAppointmentData({
                ...appointmentData,
                address: e.target.value,
              })
            }
          />
        </FormControl>

        <Box mt='12px' ps='12px'>
          <Checkbox
            alignItems='center'
            isChecked={appointmentData.hasVisited}
            onChange={(e) =>
              setAppointmentData({
                ...appointmentData,
                hasVisited: e.target.checked,
              })
            }
          >
            Have you visited before?
          </Checkbox>
        </Box>

        <Box textAlign='right' px='12px'>
          <Button
            mt='12px'
            size='lg'
            fontWeight='bold'
            fontSize='20px'
            letterSpacing='2px'
            bg='#1d5ea9'
            color='white'
            _hover={{
              bg: '#053c7a',
            }}
            isLoading={gettingAppointment}
            onClick={handleGetAppointment}
          >
            Get Appointment
          </Button>
        </Box>
      </Box>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        setGettingAppointment={setGettingAppointment}
      />
    </>
  );
};

export default AppointmentForm;

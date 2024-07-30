import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Image,
  Input,
  Select,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import appointmentImage from '../../assets/services.png';
import { AppointmentService } from '../../services/appointment.service';
import { AuthContext } from '../../context/AuthContext';
import { UserService } from '../../services/user.service';
import { useNavigate } from 'react-router';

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
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();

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
    hasVisited: false,
    address: '',
  });

  useEffect(() => {
    if (user) {
      setAppointmentData({
        ...appointmentData,
        firstname: user.firstname || '',
        lastname: user.lastname || '',
        email: user.email || '',
        nic: user.nic || '',
        phone: user.phone || '',
        dob: user.dob || '',
        gender: user.gender || '',
      });
    }
  }, [user]);

  const [gettingAppointment, setGettingAppointment] = useState(false);

  const toast = useToast();
  const [doctors, setDoctors] = useState([]);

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
    const appointmentDate = new Date(appointmentData.appointmentDate);
    const now = new Date();

    if (appointmentDate.getTime() - now.getTime() < 0) {
      return toast({
        title: 'Appointment date cannot be in the past',
        status: 'warning',
        duration: 2000,
        isClosable: true,
      });
    }

    if (!token) {
      toast({
        title: 'Sorry, you are not logged in!',
        status: 'warning',
        duration: 2000,
        isClosable: true,
      });

      navigate('/login');
      return;
    }

    try {
      setGettingAppointment(true);

      const response = await AppointmentService.postAppointment(
        appointmentData,
        token
      );

      if (response.success === true) {
        toast({
          title: response.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });
      }

      setAppointmentData({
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
        hasVisited: false,
        address: '',
      });
    } catch (error) {
      toast({
        title: error.response.data.message,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setGettingAppointment(false);
    }
  };

  return (
    <Flex
      gap={{ base: '0px', xl: '50px' }}
      alignItems={{ base: 'normal', xl: 'center' }}
      flexDir={{ base: 'column-reverse', xl: 'row' }}
    >
      <Image
        src={appointmentImage}
        className='animated-image'
        width='500px'
        alignSelf='center'
      />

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
            <FormLabel htmlFor='dob'>Date of Birth</FormLabel>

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
                  appointmentDate: e.target.value,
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
              value={`${appointmentData.doctor_firstname} ${appointmentData.doctor_lastname}`}
              onChange={(e) => {
                const [firstName, lastName] = e.target.value.split(' ');

                setAppointmentData({
                  ...appointmentData,
                  doctor_firstname: firstName,
                  doctor_lastname: lastName,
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
                    value={`${doctor.firstname} ${doctor.lastname}`}
                    key={index}
                  >
                    {` Dr. ${doctor.firstname} ${doctor.lastname}`}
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
            bg='linear-gradient(140deg, #9083d5, #271776ca)'
            color='white'
            _hover={{
              bg: 'linear-gradient(140deg, #271776ca, #9083d5)',
            }}
            isLoading={gettingAppointment}
            onClick={handleGetAppointment}
          >
            Get Appointment
          </Button>
        </Box>
      </Box>
    </Flex>
  );
};

export default AppointmentForm;

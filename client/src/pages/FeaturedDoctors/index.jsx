import React, { useContext, useState } from 'react';
import {
  Box,
  Flex,
  Image,
  SimpleGrid,
  Spinner,
  Text,
  useToast,
} from '@chakra-ui/react';
import noDoctor from '../../assets/no_doctors.png';
import { useNavigate } from 'react-router';
import {
  FeaturedDoctorCard,
  LoginModal,
  PatientModal,
  SearchBar,
} from '../../components';
import { AppointmentContext, AuthContext, DoctorContext } from '../../context';

const FeaturedDoctors = () => {
  const { filteredDoctors, fetchingDoctors } = useContext(DoctorContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    handleBookAppointment,
    isLoginModalOpen,
    setIsLoginModalOpen,
    appointmentData,
    setAppointmentData,
    gettingAppointment,
    setGettingAppointment,
  } = useContext(AppointmentContext);

  const [isOpen, setIsOpen] = useState(false);
  const toast = useToast();

  const handleGetPatientDetails = async (
    doctorId,
    firstname,
    lastname,
    department,
    fees
  ) => {
    if (!token) {
      setGettingAppointment(true);
      setIsLoginModalOpen(true);
      return;
    }

    setIsOpen(true);

    setAppointmentData({
      ...appointmentData,
      doctor: {
        ...appointmentData.doctor,
        firstname: firstname,
        lastname: lastname,
        id: doctorId,
      },
      consultation: fees,
      department: department,
      appointmentDate: new Date(Date.now() + 86400000).toISOString(),
    });
  };

  const handleGetAppointment = async () => {
    const requiredFields = [
      'firstname',
      'lastname',
      'email',
      'phone',
      'gender',
      'dob',
      'nic',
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

    handleBookAppointment();

    navigate(
      `/doctor/${appointmentData.doctor.firstname}-${appointmentData.doctor.lastname}:${appointmentData.doctor.id}`
    );
  };

  return (
    <Box my='40px' p={{ base: '0px 40px', xl: '0px 100px' }}>
      <SearchBar />

      <Box
        minH={{
          base: `calc(${window.innerHeight}px - 450px)`,
          lg: `calc(${window.innerHeight}px - 572px)`,
          xl: `calc(${window.innerHeight}px - 596px)`,
        }}
      >
        {fetchingDoctors ? (
          <Flex
            alignItems='center'
            justifyContent='center'
            h={{
              base: `calc(${window.innerHeight}px - 450px)`,
              lg: `calc(${window.innerHeight}px - 572px)`,
              xl: `calc(${window.innerHeight}px - 596px)`,
            }}
          >
            <Spinner
              size='lg'
              borderBottomColor='#205ca6'
              borderLeftColor='#205ca6'
            />
          </Flex>
        ) : filteredDoctors.length == 0 ? (
          <Flex
            alignItems='center'
            justifyContent='center'
            h={{
              base: `calc(${window.innerHeight}px - 450px)`,
              lg: `calc(${window.innerHeight}px - 572px)`,
              xl: `calc(${window.innerHeight}px - 596px)`,
            }}
            flexDir='column'
            p='40px'
          >
            <Image src={noDoctor} w={{ base: '100px', '2xl': '200px' }} />
            <Text fontSize='24px' color='#205ca6' fontWeight='600'>
              No Doctors found!
            </Text>
          </Flex>
        ) : filteredDoctors.length !== 0 ? (
          <SimpleGrid
            p='20px'
            spacing='4'
            columns={{ base: '1', md: '2', xl: '3', '2xl': '4' }}
          >
            {filteredDoctors?.map((doctor, index) => (
              <Box key={index}>
                <FeaturedDoctorCard
                  doctor={doctor}
                  gettingAppointmen={gettingAppointment}
                  handleGetPatientDetails={handleGetPatientDetails}
                />
              </Box>
            ))}
          </SimpleGrid>
        ) : null}
      </Box>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

      <PatientModal
        isModalOpen={isOpen}
        setIsModalOpen={setIsOpen}
        handleSavePatient={handleGetAppointment}
      />
    </Box>
  );
};

export default FeaturedDoctors;

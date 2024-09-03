import React, { useContext, useState } from 'react';
import { DoctorContext } from '../../context/DoctorContext';
import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Image,
  SimpleGrid,
  Spinner,
  Text,
  useToast,
} from '@chakra-ui/react';
import SearchBar from '../../components/SearchBar';
import noDoctor from '../../assets/no_doctors.png';
import LoginModal from '../../components/LoginModal';
import { useNavigate } from 'react-router';
import { AppointmentContext } from '../../context/AppointmentContext';
import PatientModal from '../../components/PatientModal';
import { AuthContext } from '../../context/AuthContext';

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
        ) : filteredDoctors ? (
          <SimpleGrid
            p='20px'
            spacing='4'
            columns={{ base: '1', md: '2', xl: '3', '2xl': '4' }}
          >
            {filteredDoctors?.map((doctor, index) => (
              <Card
                key={index}
                p='20px'
                w='fit-content'
                borderRadius='10px'
                border='1px solid'
                borderColor='#e3e8ee'
              >
                <Flex
                  flexDir={{ base: 'column', lg: 'row' }}
                  alignItems='center'
                  justifyContent='center'
                >
                  <Image
                    src={doctor.doctorAvtar.url}
                    w='150px'
                    h='170px'
                    p='2px'
                    outline='3px solid'
                    outlineColor='#3dacbe'
                    objectFit='cover'
                    _hover={{
                      outlineColor: '#205ca6',
                      padding: '4px',
                    }}
                    boxShadow='xl'
                  />
                  <CardBody>
                    <Text fontWeight='800'>
                      Dr. {doctor.firstname} {doctor.lastname}
                    </Text>

                    <Text fontWeight='600' color='#7f8d95'>
                      {doctor.doctorDepartment}
                    </Text>

                    <Text fontWeight='600' color='#7f8d95'>
                      NIC: {doctor.nic}
                    </Text>

                    <Text>{doctor.email}</Text>

                    <Text>+91 {doctor.phone}</Text>

                    <Button
                      mt='12px'
                      size='sm'
                      border='none'
                      fontWeight='bold'
                      fontSize='18px'
                      letterSpacing='2px'
                      bg='#205ca6'
                      color='white'
                      _hover={{
                        bg: '#1a60ac',
                      }}
                      isLoading={gettingAppointment}
                      onClick={() =>
                        handleGetPatientDetails(
                          doctor._id,
                          doctor.firstname,
                          doctor.lastname,
                          doctor.doctorDepartment,
                          doctor.fees
                        )
                      }
                    >
                      Get Appointment
                    </Button>
                  </CardBody>
                </Flex>
              </Card>
            ))}
          </SimpleGrid>
        ) : !filteredDoctors ? (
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

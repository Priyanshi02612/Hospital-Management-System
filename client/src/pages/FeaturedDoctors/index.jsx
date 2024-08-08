import React, { useContext, useState } from 'react';
import { UserContext } from '../../context/UserContext';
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
  useDisclosure,
} from '@chakra-ui/react';
import SearchBar from '../../components/SearchBar';
import noDoctor from '../../assets/no_doctors.png';
import { AuthContext } from '../../context/AuthContext';
import LoginModal from '../../components/LoginModal';
import { useNavigate } from 'react-router';

const FeaturedDoctors = () => {
  const { doctors, fetchingDoctors } = useContext(UserContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [gettingAppointment, setGettingAppointment] = useState(false);

  const { onOpen, isOpen, onClose } = useDisclosure();

  const handleGetAppointment = async (doctorId, firstname, lastname) => {
    if (!token) {
      setGettingAppointment(true);
      onOpen();
      return;
    }

    navigate(`/booking/${firstname}-${lastname}:${doctorId}`);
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
        ) : doctors ? (
          <SimpleGrid
            p='20px'
            spacing='4'
            columns={{ base: '1', lg: '2', xl: '3', '2xl': '4' }}
          >
            {doctors?.map((doctor, index) => (
              <Card
                key={index}
                p='20px'
                w='fit-content'
                borderRadius='10px'
                border='1px solid'
                borderColor='#e3e8ee'
              >
                <Flex>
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
                        handleGetAppointment(
                          doctor._id,
                          doctor.firstname,
                          doctor.lastname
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
        ) : !doctors ? (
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
        isOpen={isOpen}
        onClose={onClose}
        setGettingAppointment={setGettingAppointment}
      />
    </Box>
  );
};

export default FeaturedDoctors;

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { UserService } from '../../services/user.service';
import { Box, Button, Flex, Icon, Spinner, Text } from '@chakra-ui/react';
import { BookingCard, DoctorCard } from '../../components';
import { IoIosArrowRoundBack } from 'react-icons/io';

const BookingPage = () => {
  const location = useLocation();

  const splitArray = location.pathname.split(':');
  const doctorId = splitArray[1];

  const [doctor, setDoctor] = useState();
  const [fetchingDoctor, setFetchingDoctor] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setFetchingDoctor(true);

        const response = await UserService.getDoctorById(doctorId);
        setDoctor(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setTimeout(() => {
          setFetchingDoctor(false);
        }, [500]);
      }
    };

    fetchDoctor();
  }, []);

  return (
    <Box p='20px' h='fit-content'>
      <Button
        alignItems='center'
        cursor='pointer'
        onClick={() => navigate(-1)}
        m={{ base: '0 0 12px 20px', lg: '0 0 12px 80px' }}
        bg='transparent'
      >
        <Icon as={IoIosArrowRoundBack} w='40px' h='40px' />

        <Text fontSize='20px'>Back</Text>
      </Button>

      {fetchingDoctor ? (
        <Flex
          alignItems='center'
          justifyContent='center'
          h={{ base: '80vh', xl: '62vh' }}
        >
          <Spinner
            size='lg'
            borderBottomColor='#205ca6'
            borderLeftColor='#205ca6'
          />
        </Flex>
      ) : doctor ? (
        <Flex
          mx={{ base: '20px', lg: '80px' }}
          gap='40px'
          flexDir={{ base: 'column', lg: 'row' }}
        >
          <DoctorCard doctor={doctor} />

          <BookingCard />
        </Flex>
      ) : null}
    </Box>
  );
};

export default BookingPage;

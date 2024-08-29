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
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  Text,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import { PaymentService } from '../../services/payment.service';
import { loadStripe } from '@stripe/stripe-js';
import { PUBLIC_KEY } from '../../config';
import PatientCard from '../PatientCard';
import moment from 'moment';
import './index.css';
import { AppointmentService } from '../../services/appointment.service';
import { AppointmentContext } from '../../context/AppointmentContext';

const BookingCard = () => {
  const { appointmentData, appointmentId, setAppointmentData } =
    useContext(AppointmentContext);

  const [appointmentDate, setAppointmentDate] = useState(
    appointmentData?.appointmentDate
      ? new Date(
          new Date(appointmentData?.appointmentDate).setHours(0, 0, 0, 0)
        ).toLocaleDateString('fr-CA')
      : ''
  );

  const [hasVisited, setHasVisited] = useState(appointmentData?.hasVisited);

  const toast = useToast();

  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isPaying, setIsPaying] = useState(false);

  useEffect(() => {
    setAppointmentData({
      ...appointmentData,
      appointmentDate: appointmentDate,
      hasVisited: hasVisited,
    });
  }, [hasVisited]);

  const handleBookNow = async () => {
    if (!appointmentDate) {
      return toast({
        title: 'Please select an appointment date',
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
      await AppointmentService.updatePatient(appointmentData, appointmentId);
    } catch (error) {
      console.log(error);
    }

    onOpen();
  };

  const handlePayment = async () => {
    const stripe = await loadStripe(PUBLIC_KEY);
    const totalFees = appointmentData.consultation + 100;

    try {
      setIsPaying(true);

      const session = await PaymentService.sendPayment(
        totalFees,
        appointmentId
      );
      const result = await stripe.redirectToCheckout({ sessionId: session.id });
      if (result.error) {
        console.error(result.error);
      }
    } catch (error) {
      console.log(error);
      toast({
        title: error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <Box flex='1'>
      <Card
        p='20px'
        borderRadius='10px'
        border='1px solid'
        borderColor='#e3e8ee'
        h='fit-content'
      >
        <Text fontSize='24px'>Book Appointment</Text>

        <Divider opacity='1' />

        <FormControl mt='12px'>
          <FormLabel>Select a Date:</FormLabel>

          <Input
            type='date'
            value={new Date(
              new Date(appointmentDate).setHours(0, 0, 0, 0)
            ).toLocaleDateString('fr-CA')}
            onChange={(e) =>
              setAppointmentDate(new Date(e.target.value).toISOString())
            }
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

          <Text>₹{appointmentData.consultation}</Text>
        </Flex>

        <Flex
          gap='8px'
          justifyContent='end'
          mt='20px'
          color='#205ca6'
          fontWeight='600'
        >
          <Text>Service fees:</Text>

          <Text>₹100</Text>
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
            onClick={handleBookNow}
            isDisabled={appointmentData?.isPaid}
          >
            {appointmentData?.isPaid ? 'Already booked' : 'Book Now'}
          </Button>
        </Box>
      </Card>

      <PatientCard />

      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size={{ base: 'xs', md: 'lg' }}
        isCentered
      >
        <ModalOverlay />

        <ModalContent>
          <ModalBody
            className='arsenal-sc'
            display='flex'
            alignItems='center'
            justifyContent='center'
            flexDir='column'
            p='32px 60px !important'
            bg='#f3f3f3'
            borderRadius='20px'
            boxShadow='lg'
          >
            <Flex gap='8px' fontSize='18px'>
              <Text fontWeight='600'>Patient:</Text>

              <Text>
                {appointmentData?.firstname} {appointmentData?.lastname}
              </Text>
            </Flex>

            <Flex gap='8px' fontSize='18px'>
              <Text fontWeight='600'>Doctor:</Text>

              <Text>
                {` ${appointmentData?.doctor.firstname} ${appointmentData?.doctor.lastname}`}
              </Text>
            </Flex>

            <Flex gap='8px' fontSize='18px'>
              <Text fontWeight='600'>Date:</Text>

              <Text>{moment(appointmentDate).format('L')}</Text>
            </Flex>

            <Text fontSize='20px' fontWeight='600' textAlign='center' mt='12px'>
              Your appointment has been booked successfully. To proceed, please
              pay the consultation fees here.
            </Text>

            <Flex gap='20px' mt='20px'>
              <Button
                flex='1'
                border='none'
                letterSpacing='2px'
                bg='#1a60ac'
                color='white'
                _hover={{
                  bg: '#3dacbe',
                }}
                onClick={onClose}
              >
                Cancle
              </Button>

              <Button
                flex='1'
                border='none'
                letterSpacing='2px'
                bg='#1a60ac'
                color='white'
                _hover={{
                  bg: '#3dacbe',
                }}
                isLoading={isPaying}
                onClick={handlePayment}
              >
                Pay Fees
              </Button>
            </Flex>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default BookingCard;

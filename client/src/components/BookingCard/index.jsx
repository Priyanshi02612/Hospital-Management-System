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
import React, { useState } from 'react';
import { PaymentService } from '../../services/payment.service';
import { loadStripe } from '@stripe/stripe-js';
import { PUBLIC_KEY } from '../../config';
import PatientCard from '../PatientCard';

const BookingCard = () => {
  const appointmentData = JSON.parse(localStorage.getItem('appointmentData'));
  const appointmentId = localStorage.getItem('appointmentId');

  const [appointmentDate, setAppointmentDate] = useState(
    appointmentData.appointmentDate
  );

  const [hasVisited, setHasVisited] = useState(appointmentData.hasVisited);

  const toast = useToast();

  const fees = 200;

  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isPaying, setIsPaying] = useState(false);

  const handlePayment = async () => {
    const stripe = await loadStripe(PUBLIC_KEY);

    try {
      setIsPaying(true);

      const session = await PaymentService.sendPayment(fees, appointmentId);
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
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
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

          <Text>₹{fees}</Text>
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
            onClick={onOpen}
          >
            Book Now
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
            gap='40px'
            p='32px 60px !important'
            bg='#f3f3f3'
            borderRadius='20px'
            boxShadow='lg'
          >
            <Text fontSize='20px' fontWeight='600' textAlign='center'>
              Your appointment has been booked successfully. To proceed, please
              pay the consultation fees here.
            </Text>

            <Flex gap='20px'>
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

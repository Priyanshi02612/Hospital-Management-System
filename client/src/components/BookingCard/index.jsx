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
  VStack,
  HStack,
  Badge,
  Icon,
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
import { FaCreditCard, FaCalendarCheck, FaLock } from 'react-icons/fa';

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
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }

    const date = new Date(appointmentDate);
    const now = new Date();

    if (date.getTime() - now.getTime() < 0) {
      return toast({
        title: 'Appointment date cannot be in the past',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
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
    const totalFees = (appointmentData.consultation || 500) + 100;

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
        title: error?.message || 'Payment initiation failed',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <Box w="100%">
      <Card
        p="24px"
        borderRadius="24px"
        bg="white"
        border="1px solid"
        borderColor="darkSlate.200"
        boxShadow="0 10px 30px rgba(0,0,0,0.05)"
      >
        <VStack spacing="20px" align="stretch">
          <HStack justify="space-between" align="center">
            <Text fontSize="20px" fontWeight="800" color="darkSlate.900">
              Confirm Appointment
            </Text>
            <Badge colorScheme="teal" px="10px" py="4px" borderRadius="full" fontSize="11px">
              Step 2 of 2
            </Badge>
          </HStack>

          <Divider borderColor="darkSlate.200" />

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Select Schedule Date
            </FormLabel>
            <Input
              type="date"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={new Date(
                new Date(appointmentDate).setHours(0, 0, 0, 0)
              ).toLocaleDateString('fr-CA')}
              onChange={(e) =>
                setAppointmentDate(new Date(e.target.value).toISOString())
              }
            />
          </FormControl>

          <Checkbox
            colorScheme="teal"
            isChecked={hasVisited}
            onChange={(e) => setHasVisited(e.target.checked)}
          >
            <Text fontSize="13px" fontWeight="600" color="darkSlate.700">
              I have visited this doctor before
            </Text>
          </Checkbox>

          <Box bg="darkSlate.50" p="16px" borderRadius="16px" border="1px solid" borderColor="darkSlate.200">
            <VStack spacing="10px" fontSize="14px">
              <HStack justify="space-between" w="100%" color="darkSlate.600">
                <Text>Doctor Consultation Fee:</Text>
                <Text fontWeight="700" color="darkSlate.900">
                  ₹{appointmentData.consultation || 500}
                </Text>
              </HStack>
              <HStack justify="space-between" w="100%" color="darkSlate.600">
                <Text>Hospital Service & Registration:</Text>
                <Text fontWeight="700" color="darkSlate.900">
                  ₹100
                </Text>
              </HStack>
              <Divider borderColor="darkSlate.200" />
              <HStack justify="space-between" w="100%" fontSize="16px" fontWeight="800">
                <Text color="darkSlate.900">Total Amount Payable:</Text>
                <Text color="brand.600">
                  ₹{(appointmentData.consultation || 500) + 100}
                </Text>
              </HStack>
            </VStack>
          </Box>

          <Button
            variant="gradientBrand"
            size="lg"
            h="48px"
            borderRadius="12px"
            fontSize="15px"
            fontWeight="700"
            leftIcon={<FaCalendarCheck />}
            onClick={handleBookNow}
            isDisabled={appointmentData?.isPaid}
          >
            {appointmentData?.isPaid ? 'Appointment Confirmed & Paid' : 'Confirm & Proceed to Pay'}
          </Button>
        </VStack>
      </Card>

      <PatientCard />

      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size={{ base: 'xs', md: 'lg' }}
        isCentered
      >
        <ModalOverlay backdropFilter="blur(8px)" bg="rgba(15, 23, 42, 0.5)" />
        <ModalContent borderRadius="24px" overflow="hidden">
          <ModalBody p="32px">
            <VStack spacing="20px" align="stretch">
              <Flex w="50px" h="50px" borderRadius="full" bg="brand.50" color="brand.500" align="center" justify="center" mx="auto">
                <Icon as={FaCreditCard} w="24px" h="24px" />
              </Flex>

              <VStack spacing="6px" textAlign="center">
                <Text fontSize="22px" fontWeight="800" color="darkSlate.900">
                  Appointment Scheduled!
                </Text>
                <Text fontSize="14px" color="darkSlate.500">
                  Please complete the checkout payment to lock in your appointment slot.
                </Text>
              </VStack>

              <VStack bg="darkSlate.50" p="16px" borderRadius="16px" spacing="8px" align="stretch" fontSize="14px">
                <HStack justify="space-between">
                  <Text color="darkSlate.500">Patient:</Text>
                  <Text fontWeight="700">{appointmentData?.firstname} {appointmentData?.lastname}</Text>
                </HStack>
                <HStack justify="space-between">
                  <Text color="darkSlate.500">Doctor:</Text>
                  <Text fontWeight="700">Dr. {appointmentData?.doctor?.firstname} {appointmentData?.doctor?.lastname}</Text>
                </HStack>
                <HStack justify="space-between">
                  <Text color="darkSlate.500">Date:</Text>
                  <Text fontWeight="700">{moment(appointmentDate).format('LL')}</Text>
                </HStack>
                <HStack justify="space-between" borderTop="1px solid" borderColor="darkSlate.200" pt="8px">
                  <Text color="darkSlate.500">Total:</Text>
                  <Text fontWeight="800" color="brand.600">₹{(appointmentData?.consultation || 500) + 100}</Text>
                </HStack>
              </VStack>

              <HStack spacing="14px" pt="8px">
                <Button
                  flex="1"
                  variant="outlineBrand"
                  borderRadius="12px"
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  flex="1"
                  variant="gradientBrand"
                  borderRadius="12px"
                  isLoading={isPaying}
                  leftIcon={<FaLock />}
                  onClick={handlePayment}
                >
                  Pay Securely
                </Button>
              </HStack>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default BookingCard;

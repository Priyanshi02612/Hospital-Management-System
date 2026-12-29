import React, { useContext, useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import moment from 'moment';
import { loadStripe } from '@stripe/stripe-js';
import { LuArrowLeft, LuCreditCard, LuXCircle } from 'react-icons/lu';
import { PUBLIC_KEY } from '../../config';
import { AppointmentService } from '../../services/appointment.service';
import { PaymentService } from '../../services/payment.service';
import { HospitalContext } from '../../context/HospitalContext';
import { ConfirmationModal, ErrorState, LoadingSkeleton } from '../../components';
import { getErrorMessage } from '../../services/api';

const AppointmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { settings, formatPrice } = useContext(HospitalContext);
  const cancelDisclosure = useDisclosure();

  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const loadAppointment = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await AppointmentService.getAppointmentById(id);
      setAppointment(res.data);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load appointment details.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointment();
  }, [id]);

  const handlePayNow = async () => {
    if (!appointment) return;
    try {
      setPaying(true);
      const serviceFee = Number(settings?.serviceFee ?? 100);
      const totalFees = Number(appointment.consultation || 500) + serviceFee;
      localStorage.setItem('appointmentData', JSON.stringify(appointment));
      localStorage.setItem('appointmentId', appointment._id);

      const session = await PaymentService.sendPayment(totalFees, appointment._id);
      const stripe = await loadStripe(PUBLIC_KEY);
      const result = await stripe.redirectToCheckout({ sessionId: session.id });
      if (result.error) {
        toast({ title: result.error.message, status: 'error', duration: 3500, isClosable: true });
      }
    } catch (err) {
      toast({
        title: getErrorMessage(err, 'Unable to initiate checkout payment.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
      });
    } finally {
      setPaying(false);
    }
  };

  const handleCancel = async () => {
    try {
      setCancelling(true);
      const res = await AppointmentService.cancelAppointment(appointment._id, 'Cancelled by patient');
      toast({ title: res.message || 'Appointment cancelled.', status: 'success', duration: 3000 });
      cancelDisclosure.onClose();
      loadAppointment();
    } catch (err) {
      toast({ title: getErrorMessage(err, 'Cancel failed.'), status: 'error', duration: 3500 });
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return <LoadingSkeleton count={2} columns={{ base: 1 }} />;
  }

  if (error || !appointment) {
    return <ErrorState message={error} onRetry={() => navigate('/dashboard/appointments')} />;
  }

  const serviceFee = Number(settings?.serviceFee ?? 100);
  const consultationFee = Number(appointment.consultation || 500);
  const canModify = ['pending', 'accepted', 'confirmed', 'rescheduled'].includes(appointment.status);

  return (
    <VStack spacing="20px" align="stretch">
      <Button
        alignSelf="flex-start"
        variant="ghost"
        color="#174B87"
        leftIcon={<LuArrowLeft />}
        onClick={() => navigate('/dashboard/appointments')}
      >
        Back to My Appointments
      </Button>

      <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p={{ base: '20px', md: '28px' }}>
        <Flex justify="space-between" align={{ base: 'flex-start', md: 'center' }} flexDir={{ base: 'column', md: 'row' }} gap="14px" mb="20px">
          <Box>
            <HStack spacing="8px" mb="6px">
              <Badge colorScheme="blue" borderRadius="6px" textTransform="capitalize">
                {appointment.status}
              </Badge>
              <Badge colorScheme={appointment.isPaid ? 'green' : 'yellow'} borderRadius="6px">
                {appointment.isPaid ? 'Paid' : 'Payment Pending'}
              </Badge>
              {appointment.bookingCode && (
                <Text fontSize="12px" fontWeight="700" color="#64748B">
                  Code: {appointment.bookingCode}
                </Text>
              )}
            </HStack>
            <Heading as="h1" fontSize="22px" fontWeight="800" color="#102B50">
              Dr. {appointment.doctor?.firstname} {appointment.doctor?.lastname}
            </Heading>
            <Text fontSize="14px" fontWeight="600" color="#079BA5" textTransform="capitalize">
              {appointment.department}
            </Text>
          </Box>

          <HStack spacing="10px" flexWrap="wrap">
            {!appointment.isPaid && canModify && (
              <Button
                variant="primaryBlue"
                size="sm"
                leftIcon={<LuCreditCard />}
                isLoading={paying}
                onClick={handlePayNow}
              >
                Pay {formatPrice(consultationFee + serviceFee)}
              </Button>
            )}
            {canModify && (
              <Button
                colorScheme="red"
                variant="outline"
                size="sm"
                leftIcon={<LuXCircle />}
                onClick={cancelDisclosure.onOpen}
              >
                Cancel Appointment
              </Button>
            )}
          </HStack>
        </Flex>

        <Divider borderColor="#E2E8F0" mb="20px" />

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="20px">
          <Box bg="#F5F8FC" p="16px" borderRadius="10px" border="1px solid #E2E8F0">
            <Text fontSize="14px" fontWeight="700" color="#102B50" mb="10px">
              Schedule &amp; Visit Information
            </Text>
            <VStack align="stretch" spacing="6px" fontSize="13px" color="#172B3D">
              <Text>
                <strong>Date:</strong>{' '}
                {appointment.appointmentDateKey
                  ? moment(appointment.appointmentDateKey, 'YYYY-MM-DD').format('MMMM D, YYYY')
                  : moment(appointment.appointmentDate).format('MMMM D, YYYY')}
              </Text>
              <Text><strong>Time Slot:</strong> {appointment.appointmentTime || 'Standard OPD Queue'}</Text>
              <Text><strong>Patient Name:</strong> {appointment.firstname} {appointment.lastname}</Text>
              <Text><strong>Email:</strong> {appointment.email}</Text>
              <Text><strong>Phone:</strong> {appointment.phone}</Text>
              {appointment.reason && <Text><strong>Reason:</strong> {appointment.reason}</Text>}
            </VStack>
          </Box>

          <Box bg="#F5F8FC" p="16px" borderRadius="10px" border="1px solid #E2E8F0">
            <Text fontSize="14px" fontWeight="700" color="#102B50" mb="10px">
              Fee Summary
            </Text>
            <VStack align="stretch" spacing="8px" fontSize="13px" color="#172B3D">
              <HStack justify="space-between">
                <Text color="#64748B">Doctor Consultation</Text>
                <Text fontWeight="700">{formatPrice(consultationFee)}</Text>
              </HStack>
              <HStack justify="space-between">
                <Text color="#64748B">Hospital Service Charge</Text>
                <Text fontWeight="700">{formatPrice(serviceFee)}</Text>
              </HStack>
              <Divider borderColor="#CBD5E1" />
              <HStack justify="space-between" fontSize="15px" fontWeight="800" color="#174B87">
                <Text>Total</Text>
                <Text>{formatPrice(consultationFee + serviceFee)}</Text>
              </HStack>
            </VStack>
          </Box>
        </SimpleGrid>

        {appointment.statusHistory?.length > 0 && (
          <Box mt="24px">
            <Text fontSize="15px" fontWeight="700" color="#102B50" mb="12px">
              Status History
            </Text>
            <VStack align="stretch" spacing="8px">
              {appointment.statusHistory.map((item, idx) => (
                <HStack
                  key={idx}
                  justify="space-between"
                  p="10px 14px"
                  bg="#F5F8FC"
                  borderRadius="8px"
                  border="1px solid #E2E8F0"
                  fontSize="13px"
                >
                  <HStack spacing="10px">
                    <Badge textTransform="capitalize" colorScheme="blue">
                      {item.status}
                    </Badge>
                    <Text color="#172B3D">{item.note || 'Status updated'}</Text>
                  </HStack>
                  <Text color="#64748B" fontSize="12px">
                    {moment(item.changedAt).format('MMM D, YYYY h:mm A')}
                  </Text>
                </HStack>
              ))}
            </VStack>
          </Box>
        )}
      </Box>

      <ConfirmationModal
        isOpen={cancelDisclosure.isOpen}
        onClose={cancelDisclosure.onClose}
        onConfirm={handleCancel}
        title="Cancel Appointment"
        message="Are you sure you want to cancel this appointment?"
        confirmText="Cancel Appointment"
        isLoading={cancelling}
      />
    </VStack>
  );
};

export default AppointmentDetails;

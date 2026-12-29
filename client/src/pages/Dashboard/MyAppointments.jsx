import React, { useContext, useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Text,
  Textarea,
  VStack,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { LuCalendarCheck, LuEye, LuRefreshCw, LuXCircle } from 'react-icons/lu';
import { AuthContext } from '../../context/AuthContext';
import { HospitalContext } from '../../context/HospitalContext';
import { AppointmentService } from '../../services/appointment.service';
import {
  ConfirmationModal,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  TimeSlotPicker,
} from '../../components';
import { getErrorMessage } from '../../services/api';

const STATUS_COLORS = {
  pending: 'orange',
  accepted: 'green',
  confirmed: 'green',
  completed: 'blue',
  rescheduled: 'teal',
  cancelled: 'red',
  rejected: 'red',
};

const MyAppointments = () => {
  const { userId } = useContext(AuthContext);
  const { formatPrice } = useContext(HospitalContext);
  const navigate = useNavigate();
  const toast = useToast();

  const [appointments, setAppointments] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Cancel state
  const cancelDisclosure = useDisclosure();
  const [targetAppt, setTargetAppt] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelling, setCancelling] = useState(false);

  // Reschedule state
  const rescheduleDisclosure = useDisclosure();
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [rescheduling, setRescheduling] = useState(false);

  const todayStr = (() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  })();

  const loadAppointments = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      setError('');
      const res = await AppointmentService.getAppointments(userId, { status: statusFilter });
      setAppointments(res.data || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load appointments.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, [userId, statusFilter]);

  const handleConfirmCancel = async () => {
    if (!targetAppt) return;
    try {
      setCancelling(true);
      const res = await AppointmentService.cancelAppointment(targetAppt._id, cancelReason);
      toast({
        title: res.message || 'Appointment cancelled.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      cancelDisclosure.onClose();
      setCancelReason('');
      loadAppointments();
    } catch (err) {
      toast({
        title: getErrorMessage(err, 'Could not cancel appointment.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
      });
    } finally {
      setCancelling(false);
    }
  };

  const handleConfirmReschedule = async () => {
    if (!targetAppt || !newDate || !newTime) {
      return toast({
        title: 'Please select both a new date and an available time slot.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
    }
    try {
      setRescheduling(true);
      const res = await AppointmentService.rescheduleAppointment(targetAppt._id, {
        appointmentDate: newDate,
        appointmentTime: newTime,
        reason: rescheduleReason,
      });
      toast({
        title: res.message || 'Appointment rescheduled!',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      rescheduleDisclosure.onClose();
      setNewDate('');
      setNewTime('');
      setRescheduleReason('');
      loadAppointments();
    } catch (err) {
      toast({
        title: getErrorMessage(err, 'Could not reschedule appointment.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
      });
    } finally {
      setRescheduling(false);
    }
  };

  return (
    <VStack spacing="20px" align="stretch">
      <Flex
        bg="#FFFFFF"
        border="1px solid #E2E8F0"
        borderRadius="12px"
        p="20px 24px"
        justify="space-between"
        align={{ base: 'flex-start', md: 'center' }}
        flexDir={{ base: 'column', md: 'row' }}
        gap="14px"
      >
        <Box>
          <Heading as="h1" fontSize="22px" fontWeight="800" color="#102B50">
            My Appointments
          </Heading>
          <Text fontSize="13px" color="#64748B">
            View, pay, reschedule, or cancel your scheduled consultations.
          </Text>
        </Box>

        <HStack spacing="12px" w={{ base: '100%', md: 'auto' }}>
          <Select
            h="40px"
            w={{ base: '100%', md: '180px' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter appointments by status"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="accepted">Accepted</option>
            <option value="rescheduled">Rescheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </Select>

          <Button
            variant="primaryBlue"
            size="sm"
            h="40px"
            flexShrink={0}
            leftIcon={<LuCalendarCheck />}
            onClick={() => navigate('/appointment')}
          >
            New Booking
          </Button>
        </HStack>
      </Flex>

      {loading ? (
        <LoadingSkeleton count={3} columns={{ base: 1 }} height="compact" />
      ) : error ? (
        <ErrorState message={error} onRetry={loadAppointments} />
      ) : appointments.length === 0 ? (
        <EmptyState
          title="No Appointments Found"
          description="You do not have any appointments matching the selected filter."
          actionLabel="Book an Appointment"
          onAction={() => navigate('/appointment')}
        />
      ) : (
        <VStack spacing="14px" align="stretch">
          {appointments.map((appt) => {
            const canModify = ['pending', 'accepted', 'confirmed', 'rescheduled'].includes(appt.status);
            return (
              <Box
                key={appt._id}
                bg="#FFFFFF"
                border="1px solid #E2E8F0"
                borderRadius="12px"
                p="20px"
              >
                <Flex
                  justify="space-between"
                  align={{ base: 'flex-start', md: 'center' }}
                  direction={{ base: 'column', md: 'row' }}
                  gap="16px"
                >
                  <VStack align="flex-start" spacing="4px">
                    <HStack spacing="8px" flexWrap="wrap">
                      <Badge colorScheme={STATUS_COLORS[appt.status] || 'gray'} textTransform="capitalize" borderRadius="6px">
                        {appt.status}
                      </Badge>
                      <Badge colorScheme={appt.isPaid ? 'green' : 'yellow'} borderRadius="6px">
                        {appt.isPaid ? 'Paid' : 'Payment Pending'}
                      </Badge>
                      {appt.bookingCode && (
                        <Text fontSize="12px" color="#64748B" fontWeight="600">
                          #{appt.bookingCode}
                        </Text>
                      )}
                    </HStack>

                    <Text fontSize="17px" fontWeight="800" color="#172B3D" pt="2px">
                      Dr. {appt.doctor?.firstname} {appt.doctor?.lastname}
                    </Text>
                    <Text fontSize="13px" fontWeight="600" color="#079BA5" textTransform="capitalize">
                      {appt.department} &bull; {formatPrice(appt.consultation || 500)}
                    </Text>
                    <Text fontSize="13px" color="#64748B">
                      {appt.appointmentDateKey
                        ? moment(appt.appointmentDateKey, 'YYYY-MM-DD').format('MMM D, YYYY')
                        : moment(appt.appointmentDate).format('MMM D, YYYY')}
                      {appt.appointmentTime ? ` at ${appt.appointmentTime}` : ''}
                    </Text>
                  </VStack>

                  <HStack spacing="8px" flexWrap="wrap">
                    <Button
                      size="sm"
                      variant="outlineBlue"
                      leftIcon={<LuEye size={14} />}
                      onClick={() => navigate(`/dashboard/appointments/${appt._id}`)}
                    >
                      Details
                    </Button>

                    {canModify && (
                      <>
                        <Button
                          size="sm"
                          variant="glass"
                          leftIcon={<LuRefreshCw size={14} />}
                          onClick={() => {
                            setTargetAppt(appt);
                            setNewDate(
                              appt.appointmentDateKey ||
                                (appt.appointmentDate ? String(appt.appointmentDate).split('T')[0] : todayStr)
                            );
                            setNewTime('');
                            rescheduleDisclosure.onOpen();
                          }}
                        >
                          Reschedule
                        </Button>
                        <Button
                          size="sm"
                          colorScheme="red"
                          variant="outline"
                          leftIcon={<LuXCircle size={14} />}
                          onClick={() => {
                            setTargetAppt(appt);
                            cancelDisclosure.onOpen();
                          }}
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                  </HStack>
                </Flex>
              </Box>
            );
          })}
        </VStack>
      )}

      {/* Cancel Modal */}
      <ConfirmationModal
        isOpen={cancelDisclosure.isOpen}
        onClose={cancelDisclosure.onClose}
        onConfirm={handleConfirmCancel}
        title="Cancel Appointment"
        message={`Are you sure you want to cancel your appointment with Dr. ${targetAppt?.doctor?.firstname || ''} ${targetAppt?.doctor?.lastname || ''}?`}
        confirmText="Cancel Appointment"
        isLoading={cancelling}
      >
        <FormControl>
          <FormLabel fontSize="13px" fontWeight="600">Reason (Optional)</FormLabel>
          <Textarea
            rows={2}
            placeholder="Reason for cancellation..."
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
          />
        </FormControl>
      </ConfirmationModal>

      {/* Reschedule Modal */}
      <Modal isOpen={rescheduleDisclosure.isOpen} onClose={rescheduleDisclosure.onClose} size="lg" isCentered>
        <ModalOverlay bg="rgba(16, 43, 80, 0.45)" />
        <ModalContent borderRadius="12px">
          <ModalHeader fontSize="18px" fontWeight="800" color="#102B50">
            Reschedule Appointment
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing="16px" align="stretch">
              <Text fontSize="13px" color="#64748B">
                Select a new date and an available slot with Dr. {targetAppt?.doctor?.firstname} {targetAppt?.doctor?.lastname}.
              </Text>

              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700">New Appointment Date</FormLabel>
                <Input
                  type="date"
                  min={todayStr}
                  value={newDate}
                  onChange={(e) => {
                    setNewDate(e.target.value);
                    setNewTime('');
                  }}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="13px" fontWeight="700">Available Time Slots</FormLabel>
                <TimeSlotPicker
                  doctorId={targetAppt?.doctorId || targetAppt?.doctor?.id}
                  date={newDate}
                  selectedSlot={newTime}
                  onSelectSlot={setNewTime}
                  excludeAppointmentId={targetAppt?._id}
                />
              </FormControl>

              <FormControl>
                <FormLabel fontSize="13px" fontWeight="700">Reason (Optional)</FormLabel>
                <Input
                  placeholder="Optional note..."
                  value={rescheduleReason}
                  onChange={(e) => setRescheduleReason(e.target.value)}
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter gap="10px">
            <Button variant="glass" size="sm" onClick={rescheduleDisclosure.onClose}>
              Close
            </Button>
            <Button
              variant="primaryBlue"
              size="sm"
              isLoading={rescheduling}
              isDisabled={!newDate || !newTime}
              onClick={handleConfirmReschedule}
            >
              Confirm Reschedule
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </VStack>
  );
};

export default MyAppointments;

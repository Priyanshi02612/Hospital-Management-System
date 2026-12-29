import { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  SimpleGrid,
  Skeleton,
  Text,
  VStack,
} from '@chakra-ui/react';
import { LuClock, LuAlertCircle, LuCalendarX } from 'react-icons/lu';
import { UserService } from '../../services/user.service';

const TimeSlotPicker = ({
  doctorId,
  date,
  selectedSlot,
  onSelectSlot,
  excludeAppointmentId = null,
}) => {
  const [loading, setLoading] = useState(false);
  const [availability, setAvailability] = useState(null);
  const [error, setError] = useState('');

  const selectedSlotRef = useRef(selectedSlot);
  const onSelectSlotRef = useRef(onSelectSlot);
  selectedSlotRef.current = selectedSlot;
  onSelectSlotRef.current = onSelectSlot;

  useEffect(() => {
    if (!doctorId || !date) {
      setAvailability(null);
      setError('');
      return;
    }

    let cancelled = false;
    const loadSlots = async () => {
      try {
        setLoading(true);
        setError('');
        const dateStr = String(date).split('T')[0];
        const response = await UserService.getDoctorAvailability(
          doctorId,
          dateStr,
          excludeAppointmentId
        );
        if (!cancelled) {
          setAvailability(response.data);
          if (selectedSlotRef.current) {
            const found = response.data?.slots?.find((s) => s.time === selectedSlotRef.current);
            if (!found || !found.available) {
              onSelectSlotRef.current('');
            }
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err?.response?.data?.error || 'Could not load available slots.');
          setAvailability(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadSlots();
    return () => {
      cancelled = true;
    };
  }, [doctorId, date, excludeAppointmentId]);

  if (!doctorId || !date) {
    return (
      <Box p="16px" bg="#F5F8FC" borderRadius="8px" border="1px dashed #CBD5E1">
        <HStack spacing="8px" color="#64748B" fontSize="13px">
          <Icon as={LuClock} w="16px" h="16px" />
          <Text>Select a doctor and appointment date to view available time slots.</Text>
        </HStack>
      </Box>
    );
  }

  if (loading) {
    return (
      <SimpleGrid columns={{ base: 2, sm: 3, md: 4 }} spacing="10px">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} h="38px" borderRadius="8px" startColor="#EEF4FB" endColor="#E2E8F0" />
        ))}
      </SimpleGrid>
    );
  }

  if (error) {
    return (
      <Flex align="center" gap="8px" p="14px" bg="#FEF2F2" borderRadius="8px" border="1px solid #FECACA" color="#DC2626" fontSize="13px">
        <Icon as={LuAlertCircle} w="16px" h="16px" flexShrink={0} />
        <Text>{error}</Text>
      </Flex>
    );
  }

  if (!availability || !availability.slots?.length || !availability.isAvailable) {
    return (
      <VStack
        align="center"
        spacing="6px"
        p="20px"
        bg="#F5F8FC"
        borderRadius="8px"
        border="1px solid #E2E8F0"
        textAlign="center"
      >
        <Icon as={LuCalendarX} w="24px" h="24px" color="#64748B" />
        <Text fontSize="14px" fontWeight="700" color="#172B3D">
          No Available Time Slots
        </Text>
        <Text fontSize="13px" color="#64748B">
          {availability?.reason || 'Please select another date or doctor.'}
        </Text>
      </VStack>
    );
  }

  return (
    <Box>
      <SimpleGrid columns={{ base: 2, sm: 3, md: 4 }} spacing="10px">
        {availability.slots.map((slot) => {
          const isSelected = selectedSlot === slot.time;
          return (
            <Button
              key={slot.time}
              type="button"
              size="sm"
              h="38px"
              fontSize="13px"
              fontWeight="600"
              borderRadius="8px"
              isDisabled={!slot.available}
              bg={isSelected ? '#174B87' : slot.available ? '#FFFFFF' : '#F1F5F9'}
              color={isSelected ? '#FFFFFF' : slot.available ? '#172B3D' : '#94A3B8'}
              border="1px solid"
              borderColor={isSelected ? '#174B87' : slot.available ? '#CBD5E1' : '#E2E8F0'}
              _hover={
                slot.available
                  ? {
                      borderColor: '#079BA5',
                      bg: isSelected ? '#102B50' : '#EEF4FB',
                    }
                  : undefined
              }
              onClick={() => slot.available && onSelectSlot(slot.time)}
              aria-pressed={isSelected}
            >
              {slot.label}
            </Button>
          );
        })}
      </SimpleGrid>

      <HStack spacing="16px" mt="10px" fontSize="11px" color="#64748B" flexWrap="wrap">
        <HStack spacing="5px">
          <Box w="10px" h="10px" borderRadius="2px" bg="#FFFFFF" border="1px solid #CBD5E1" />
          <Text>Available</Text>
        </HStack>
        <HStack spacing="5px">
          <Box w="10px" h="10px" borderRadius="2px" bg="#174B87" />
          <Text>Selected</Text>
        </HStack>
        <HStack spacing="5px">
          <Box w="10px" h="10px" borderRadius="2px" bg="#F1F5F9" border="1px solid #E2E8F0" />
          <Text>Booked / Unavailable</Text>
        </HStack>
      </HStack>
    </Box>
  );
};

export default TimeSlotPicker;

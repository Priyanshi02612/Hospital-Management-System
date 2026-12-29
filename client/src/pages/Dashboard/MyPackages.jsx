import React, { useContext, useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { LuPackageCheck, LuXCircle } from 'react-icons/lu';
import { PackageService } from '../../services/package.service';
import { HospitalContext } from '../../context/HospitalContext';
import { EmptyState, ErrorState, LoadingSkeleton } from '../../components';
import { getErrorMessage } from '../../services/api';

const MyPackages = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { formatPrice } = useContext(HospitalContext);

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBookings = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await PackageService.getMyBookings();
      setBookings(res.data || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load health package bookings.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      const res = await PackageService.cancelBooking(id);
      toast({ title: res.message || 'Package booking cancelled.', status: 'success', duration: 3000 });
      loadBookings();
    } catch (err) {
      toast({ title: getErrorMessage(err, 'Failed to cancel.'), status: 'error', duration: 3000 });
    }
  };

  return (
    <VStack spacing="20px" align="stretch">
      <Flex bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="20px 24px" justify="space-between" align="center" flexWrap="wrap" gap="12px">
        <Box>
          <Heading as="h1" fontSize="22px" fontWeight="800" color="#102B50">
            My Health Package Bookings
          </Heading>
          <Text fontSize="13px" color="#64748B">
            Track your preventive diagnostic checkup bookings.
          </Text>
        </Box>
        <Button variant="primaryBlue" size="sm" onClick={() => navigate('/packages')}>
          Browse Packages
        </Button>
      </Flex>

      {loading ? (
        <LoadingSkeleton count={2} columns={{ base: 1 }} height="compact" />
      ) : error ? (
        <ErrorState message={error} onRetry={loadBookings} />
      ) : bookings.length === 0 ? (
        <EmptyState
          icon={LuPackageCheck}
          title="No Health Package Bookings"
          description="You have not booked any preventive health checkup packages yet."
          actionLabel="Explore Health Packages"
          onAction={() => navigate('/packages')}
        />
      ) : (
        <VStack spacing="14px" align="stretch">
          {bookings.map((b) => (
            <Box key={b._id} bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="20px">
              <Flex justify="space-between" align={{ base: 'flex-start', md: 'center' }} flexDir={{ base: 'column', md: 'row' }} gap="14px">
                <VStack align="flex-start" spacing="4px">
                  <HStack spacing="8px">
                    <Badge colorScheme={b.status === 'cancelled' ? 'red' : 'teal'} textTransform="capitalize" borderRadius="6px">
                      {b.status}
                    </Badge>
                    <Text fontSize="12px" fontWeight="600" color="#64748B">
                      #{b.bookingCode}
                    </Text>
                  </HStack>
                  <Text fontSize="17px" fontWeight="800" color="#172B3D">
                    {b.packageName}
                  </Text>
                  <Text fontSize="13px" color="#64748B">
                    Date: {moment(b.preferredDate).format('MMM D, YYYY')} &bull; Slot: {b.preferredSlot} &bull; {formatPrice(b.price)}
                  </Text>
                </VStack>

                {b.status !== 'cancelled' && b.status !== 'completed' && (
                  <Button
                    size="sm"
                    colorScheme="red"
                    variant="outline"
                    leftIcon={<LuXCircle size={14} />}
                    onClick={() => handleCancel(b._id)}
                  >
                    Cancel Booking
                  </Button>
                )}
              </Flex>
            </Box>
          ))}
        </VStack>
      )}
    </VStack>
  );
};

export default MyPackages;

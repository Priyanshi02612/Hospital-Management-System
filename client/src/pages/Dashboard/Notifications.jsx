import React, { useEffect, useState } from 'react';
import { Badge, Box, Button, Flex, Heading, HStack, Text, VStack, useToast } from '@chakra-ui/react';
import moment from 'moment';
import { LuBell, LuCheckCheck } from 'react-icons/lu';
import { PatientService } from '../../services/patient.service';
import { EmptyState, ErrorState, LoadingSkeleton } from '../../components';
import { getErrorMessage } from '../../services/api';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const toast = useToast();

  const loadNotifications = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await PatientService.getNotifications();
      setNotifications(res.data || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load notifications.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await PatientService.markNotificationRead(id);
      setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
    } catch (err) {
      toast({ title: getErrorMessage(err), status: 'error', duration: 2500 });
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await PatientService.markAllNotificationsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      toast({ title: 'All notifications marked as read.', status: 'success', duration: 2500 });
    } catch (err) {
      toast({ title: getErrorMessage(err), status: 'error', duration: 2500 });
    }
  };

  return (
    <VStack spacing="20px" align="stretch">
      <Flex bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="20px 24px" justify="space-between" align="center" flexWrap="wrap" gap="12px">
        <Box>
          <Heading as="h1" fontSize="22px" fontWeight="800" color="#102B50">
            Notifications
          </Heading>
          <Text fontSize="13px" color="#64748B">
            Appointment confirmations, updates, and account alerts.
          </Text>
        </Box>
        {notifications.some((n) => !n.isRead) && (
          <Button variant="outlineBlue" size="sm" leftIcon={<LuCheckCheck />} onClick={handleMarkAllRead}>
            Mark All Read
          </Button>
        )}
      </Flex>

      {loading ? (
        <LoadingSkeleton count={3} columns={{ base: 1 }} height="compact" />
      ) : error ? (
        <ErrorState message={error} onRetry={loadNotifications} />
      ) : notifications.length === 0 ? (
        <EmptyState
          icon={LuBell}
          title="No Notifications"
          description="You are all caught up. Updates on your bookings will appear here."
        />
      ) : (
        <VStack spacing="12px" align="stretch">
          {notifications.map((n) => (
            <Box
              key={n._id}
              bg={n.isRead ? '#FFFFFF' : '#EEF4FB'}
              border="1px solid"
              borderColor={n.isRead ? '#E2E8F0' : '#ADC9EB'}
              borderRadius="12px"
              p="18px 20px"
            >
              <Flex justify="space-between" align="flex-start" gap="12px">
                <Box>
                  <HStack spacing="8px" mb="4px">
                    <Badge colorScheme={n.isRead ? 'gray' : 'blue'} textTransform="capitalize" borderRadius="6px">
                      {n.type}
                    </Badge>
                    <Text fontSize="12px" color="#64748B">
                      {moment(n.createdAt).fromNow()}
                    </Text>
                  </HStack>
                  <Text fontSize="15px" fontWeight="700" color="#172B3D">
                    {n.title}
                  </Text>
                  <Text fontSize="13px" color="#64748B" mt="2px">
                    {n.message}
                  </Text>
                </Box>
                {!n.isRead && (
                  <Button size="xs" variant="outlineBlue" flexShrink={0} onClick={() => handleMarkRead(n._id)}>
                    Mark Read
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

export default Notifications;

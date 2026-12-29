import React, { useContext, useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import {
  LuArrowRight,
  LuCalendarCheck,
  LuCalendarClock,
  LuCheckCircle2,
  LuClock,
  LuXCircle,
} from 'react-icons/lu';
import { PatientService } from '../../services/patient.service';
import { AuthContext } from '../../context/AuthContext';
import { EmptyState, ErrorState, LoadingSkeleton, ServiceCard } from '../../components';

const Overview = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadOverview = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await PatientService.getOverview();
      setData(res.data);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to load dashboard overview.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  if (loading) {
    return <LoadingSkeleton count={4} columns={{ base: 1, sm: 2, lg: 4 }} height="compact" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={loadOverview} />;
  }

  const counts = data?.counts || {};
  const nextAppt = data?.nextAppointment;

  const statCards = [
    { label: 'Upcoming Appointments', value: counts.upcoming ?? 0, icon: LuCalendarClock, color: '#174B87', bg: '#EEF4FB' },
    { label: 'Completed Visits', value: counts.completed ?? 0, icon: LuCheckCircle2, color: '#16A34A', bg: '#F0FDF4' },
    { label: 'Pending Approval', value: counts.pending ?? 0, icon: LuClock, color: '#D97706', bg: '#FFFBEB' },
    { label: 'Cancelled', value: counts.cancelled ?? 0, icon: LuXCircle, color: '#DC2626', bg: '#FEF2F2' },
  ];

  return (
    <VStack spacing="24px" align="stretch">
      {/* Greeting Banner */}
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        justify="space-between"
        align={{ base: 'flex-start', sm: 'center' }}
        gap="16px"
        bg="#FFFFFF"
        border="1px solid #E2E8F0"
        borderRadius="12px"
        p="24px"
      >
        <Box>
          <Heading as="h1" fontSize={{ base: '22px', md: '26px' }} fontWeight="800" color="#102B50">
            Welcome back, {user?.firstname || 'Patient'}
          </Heading>
          <Text fontSize="14px" color="#64748B" mt="4px">
            Manage your upcoming doctor visits, health checkups, and medical updates.
          </Text>
        </Box>
        <Button
          variant="primaryBlue"
          leftIcon={<LuCalendarCheck />}
          onClick={() => navigate('/appointment')}
          flexShrink={0}
        >
          Book Appointment
        </Button>
      </Flex>

      {/* Metrics */}
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing="16px">
        {statCards.map((card) => (
          <Box
            key={card.label}
            bg="#FFFFFF"
            border="1px solid #E2E8F0"
            borderRadius="12px"
            p="20px"
          >
            <HStack justify="space-between" mb="10px">
              <Text fontSize="13px" fontWeight="600" color="#64748B">
                {card.label}
              </Text>
              <Flex w="36px" h="36px" borderRadius="8px" bg={card.bg} color={card.color} align="center" justify="center">
                <Icon as={card.icon} w="18px" h="18px" />
              </Flex>
            </HStack>
            <Text fontSize="28px" fontWeight="800" color="#102B50">
              {card.value}
            </Text>
          </Box>
        ))}
      </SimpleGrid>

      {/* Next Appointment & Recent Activity */}
      <SimpleGrid columns={{ base: 1, xl: 2 }} spacing="20px">
        <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="22px">
          <HStack justify="space-between" mb="14px">
            <Heading as="h2" fontSize="17px" fontWeight="800" color="#102B50">
              Next Appointment
            </Heading>
            <Button variant="ghost" size="xs" color="#174B87" onClick={() => navigate('/dashboard/appointments')}>
              View All
            </Button>
          </HStack>

          {nextAppt ? (
            <Box bg="#F5F8FC" border="1px solid #E2E8F0" borderRadius="10px" p="18px">
              <HStack justify="space-between" mb="8px" flexWrap="wrap">
                <Badge bg="#174B87" color="#FFFFFF" px="10px" py="3px" borderRadius="6px" textTransform="capitalize">
                  {nextAppt.status}
                </Badge>
                <Text fontSize="12px" fontWeight="600" color="#64748B">
                  {nextAppt.bookingCode || 'Scheduled'}
                </Text>
              </HStack>
              <Text fontSize="17px" fontWeight="800" color="#172B3D">
                Dr. {nextAppt.doctor?.firstname} {nextAppt.doctor?.lastname}
              </Text>
              <Text fontSize="13px" fontWeight="600" color="#079BA5" textTransform="capitalize" mb="10px">
                {nextAppt.department}
              </Text>
              <Text fontSize="13px" color="#64748B" mb="14px">
                {moment(nextAppt.appointmentDate).format('dddd, MMM D, YYYY')}
                {nextAppt.appointmentTime ? ` • ${nextAppt.appointmentTime}` : ''}
              </Text>
              <Button
                size="sm"
                variant="outlineBlue"
                rightIcon={<LuArrowRight size={14} />}
                onClick={() => navigate(`/dashboard/appointments/${nextAppt._id}`)}
              >
                View Appointment Details
              </Button>
            </Box>
          ) : (
            <EmptyState
              icon={LuCalendarClock}
              title="No Upcoming Appointments"
              description="Schedule a consultation with one of our specialists."
              actionLabel="Book Now"
              onAction={() => navigate('/appointment')}
            />
          )}
        </Box>

        <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p="22px">
          <Heading as="h2" fontSize="17px" fontWeight="800" color="#102B50" mb="14px">
            Recent Activity
          </Heading>
          {data?.recentActivity?.length > 0 ? (
            <VStack align="stretch" spacing="10px" divider={<Divider borderColor="#E2E8F0" />}>
              {data.recentActivity.map((act) => (
                <HStack key={act.id} justify="space-between" py="4px">
                  <Box minW="0">
                    <Text fontSize="14px" fontWeight="700" color="#172B3D" isTruncated>
                      {act.title}
                    </Text>
                    <Text fontSize="12px" color="#64748B" textTransform="capitalize">
                      {act.subtitle} &bull; {moment(act.date).format('MMM D, YYYY')}
                      {act.time ? ` (${act.time})` : ''}
                    </Text>
                  </Box>
                  <Badge textTransform="capitalize" colorScheme="blue" borderRadius="6px">
                    {act.status}
                  </Badge>
                </HStack>
              ))}
            </VStack>
          ) : (
            <Text fontSize="14px" color="#64748B">
              Your recent bookings and status updates will appear here.
            </Text>
          )}
        </Box>
      </SimpleGrid>

      {/* Recommended Services */}
      {data?.recommendedServices?.length > 0 && (
        <Box>
          <Heading as="h2" fontSize="18px" fontWeight="800" color="#102B50" mb="14px">
            Recommended Hospital Services
          </Heading>
          <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing="16px">
            {data.recommendedServices.map((srv) => (
              <ServiceCard key={srv._id || srv.slug} service={srv} />
            ))}
          </SimpleGrid>
        </Box>
      )}
    </VStack>
  );
};

export default Overview;

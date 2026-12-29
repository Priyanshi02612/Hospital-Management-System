import React, { useContext } from 'react';
import {
  Avatar,
  Box,
  Button,
  Divider,
  HStack,
  Icon,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LuLayoutDashboard,
  LuCalendarDays,
  LuPackageCheck,
  LuFileText,
  LuBell,
  LuUser,
  LuSettings,
  LuLogOut,
} from 'react-icons/lu';
import userAvatar from '../../assets/user_avatar.png';
import { AuthContext } from '../../context/AuthContext';

const navItems = [
  { label: 'Overview', path: '/dashboard', icon: LuLayoutDashboard, exact: true },
  { label: 'My Appointments', path: '/dashboard/appointments', icon: LuCalendarDays },
  { label: 'Health Packages', path: '/dashboard/packages', icon: LuPackageCheck },
  { label: 'Medical Records', path: '/dashboard/records', icon: LuFileText },
  { label: 'Notifications', path: '/dashboard/notifications', icon: LuBell },
  { label: 'My Profile', path: '/dashboard/profile', icon: LuUser },
  { label: 'Settings', path: '/dashboard/settings', icon: LuSettings },
];

const PatientSidebar = ({ onNavigate }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profilePic, handleLogoutUser } = useContext(AuthContext);

  const isActive = (item) => {
    if (item.exact) return location.pathname === item.path;
    return location.pathname.startsWith(item.path);
  };

  const handleGo = (path) => {
    navigate(path);
    if (onNavigate) onNavigate();
  };

  return (
    <Box
      bg="#FFFFFF"
      border="1px solid #E2E8F0"
      borderRadius="12px"
      p="20px"
      boxShadow="0 2px 10px rgba(16, 43, 80, 0.04)"
    >
      <HStack spacing="12px" pb="16px">
        <Avatar
          size="md"
          src={profilePic || user?.avtar?.url || userAvatar}
          name={`${user?.firstname || ''} ${user?.lastname || ''}`}
          border="2px solid #079BA5"
        />
        <Box minW="0">
          <Text fontSize="15px" fontWeight="700" color="#172B3D" isTruncated>
            {user?.firstname} {user?.lastname}
          </Text>
          <Text fontSize="12px" color="#64748B" isTruncated>
            {user?.email}
          </Text>
        </Box>
      </HStack>

      <Divider borderColor="#E2E8F0" mb="14px" />

      <VStack align="stretch" spacing="4px">
        {navItems.map((item) => {
          const active = isActive(item);
          return (
            <Button
              key={item.path}
              justifyContent="flex-start"
              variant="ghost"
              h="42px"
              px="12px"
              borderRadius="8px"
              fontSize="14px"
              fontWeight={active ? '700' : '600'}
              bg={active ? '#EEF4FB' : 'transparent'}
              color={active ? '#174B87' : '#172B3D'}
              leftIcon={<Icon as={item.icon} w="17px" h="17px" color={active ? '#079BA5' : '#64748B'} />}
              _hover={{ bg: '#F5F8FC', color: '#174B87' }}
              onClick={() => handleGo(item.path)}
            >
              {item.label}
            </Button>
          );
        })}

        <Divider borderColor="#E2E8F0" my="8px" />

        <Button
          justifyContent="flex-start"
          variant="ghost"
          h="42px"
          px="12px"
          borderRadius="8px"
          fontSize="14px"
          fontWeight="600"
          color="#DC2626"
          leftIcon={<Icon as={LuLogOut} w="17px" h="17px" />}
          _hover={{ bg: '#FEF2F2' }}
          onClick={() => {
            handleLogoutUser();
            navigate('/');
          }}
        >
          Logout
        </Button>
      </VStack>
    </Box>
  );
};

export default PatientSidebar;

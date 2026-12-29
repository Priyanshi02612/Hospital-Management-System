import React, { useContext, useState } from 'react';
import { Box, Heading, Switch, Text, VStack, HStack, useToast } from '@chakra-ui/react';
import { Password } from '../../components';
import { AuthContext } from '../../context/AuthContext';
import { UserService } from '../../services/user.service';
import { getErrorMessage } from '../../services/api';

const DashboardSettings = () => {
  const { user, userId, setUser } = useContext(AuthContext);
  const toast = useToast();
  const [prefs, setPrefs] = useState({
    email: user?.notificationPreferences?.email ?? true,
    appointments: user?.notificationPreferences?.appointments ?? true,
    newsletter: user?.notificationPreferences?.newsletter ?? false,
  });
  const [saving, setSaving] = useState(false);

  const handleToggle = async (key) => {
    const nextPrefs = { ...prefs, [key]: !prefs[key] };
    setPrefs(nextPrefs);
    try {
      setSaving(true);
      const res = await UserService.updateUser(userId, { notificationPreferences: nextPrefs });
      if (res.data) {
        setUser(res.data);
        localStorage.setItem('user', JSON.stringify(res.data));
      }
      toast({ title: 'Preferences saved.', status: 'success', duration: 2000 });
    } catch (err) {
      toast({ title: getErrorMessage(err), status: 'error', duration: 2500 });
    } finally {
      setSaving(false);
    }
  };

  return (
    <VStack spacing="20px" align="stretch">
      <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" p={{ base: '20px', md: '28px' }}>
        <Heading as="h1" fontSize="18px" fontWeight="800" color="#102B50" mb="4px">
          Notification Preferences
        </Heading>
        <Text fontSize="13px" color="#64748B" mb="18px">
          Control how ZeeCare Medical Center communicates appointment updates with you.
        </Text>

        <VStack align="stretch" spacing="14px" maxW="480px">
          <HStack justify="space-between">
            <Box>
              <Text fontSize="14px" fontWeight="600" color="#172B3D">Appointment Alerts</Text>
              <Text fontSize="12px" color="#64748B">Confirmations, reschedules, and reminders</Text>
            </Box>
            <Switch
              colorScheme="teal"
              isChecked={prefs.appointments}
              isDisabled={saving}
              onChange={() => handleToggle('appointments')}
            />
          </HStack>

          <HStack justify="space-between">
            <Box>
              <Text fontSize="14px" fontWeight="600" color="#172B3D">Email Receipts &amp; Summaries</Text>
              <Text fontSize="12px" color="#64748B">Digital billing receipts and updates</Text>
            </Box>
            <Switch
              colorScheme="teal"
              isChecked={prefs.email}
              isDisabled={saving}
              onChange={() => handleToggle('email')}
            />
          </HStack>
        </VStack>
      </Box>

      <Password />
    </VStack>
  );
};

export default DashboardSettings;

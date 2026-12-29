import React, { useContext, useEffect, useState } from 'react';
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Select,
  SimpleGrid,
  Text,
  Textarea,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { AuthContext } from '../../context/AuthContext';
import { UserService } from '../../services/user.service';
import { getErrorMessage } from '../../services/api';

const Profile = () => {
  const { user, userId, setUser } = useContext(AuthContext);
  const toast = useToast();

  const [accountData, setAccountData] = useState({
    firstname: '',
    lastname: '',
    nic: '',
    phone: '',
    dob: '',
    gender: '',
    bloodGroup: '',
    address: '',
  });
  const [updatingUser, setUpdatingUser] = useState(false);

  const syncFromUser = () => {
    if (user) {
      setAccountData({
        firstname: user.firstname || '',
        lastname: user.lastname || '',
        nic: user.nic || '',
        phone: user.phone || '',
        dob: user.dob ? String(user.dob).split('T')[0] : '',
        gender: user.gender || '',
        bloodGroup: user.bloodGroup || '',
        address: user.address || '',
      });
    }
  };

  useEffect(() => {
    syncFromUser();
  }, [user]);

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    const required = ['firstname', 'lastname', 'phone', 'gender', 'dob', 'nic'];
    const missing = required.filter((f) => !String(accountData[f] || '').trim());
    if (missing.length > 0) {
      return toast({
        title: 'Please complete all required profile fields.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }

    try {
      setUpdatingUser(true);
      const response = await UserService.updateUser(userId, accountData);
      if (response.success) {
        setUser(response.data);
        localStorage.setItem('user', JSON.stringify(response.data));
        toast({
          title: response.message || 'Profile updated successfully.',
          status: 'success',
          duration: 3000,
          isClosable: true,
          position: 'top-right',
        });
      }
    } catch (error) {
      toast({
        title: getErrorMessage(error, 'Failed to update profile.'),
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setUpdatingUser(false);
    }
  };

  return (
    <Box
      as="form"
      onSubmit={handleSaveChanges}
      bg="#FFFFFF"
      border="1px solid #E2E8F0"
      borderRadius="12px"
      p={{ base: '20px', md: '28px' }}
    >
      <Text fontSize="18px" fontWeight="800" color="#102B50" mb="4px">
        Personal Information
      </Text>
      <Text fontSize="13px" color="#64748B" mb="20px">
        Keep your contact and medical baseline information up to date for faster check-in.
      </Text>

      <Divider borderColor="#E2E8F0" mb="20px" />

      <VStack spacing="16px" align="stretch">
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              First Name
            </FormLabel>
            <Input
              h="42px"
              value={accountData.firstname}
              onChange={(e) => setAccountData({ ...accountData, firstname: e.target.value })}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Last Name
            </FormLabel>
            <Input
              h="42px"
              value={accountData.lastname}
              onChange={(e) => setAccountData({ ...accountData, lastname: e.target.value })}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Email Address
            </FormLabel>
            <Input h="42px" value={user?.email || ''} isDisabled bg="#F5F8FC" />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Phone Number
            </FormLabel>
            <Input
              h="42px"
              value={accountData.phone}
              onChange={(e) => setAccountData({ ...accountData, phone: e.target.value })}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              NIC / Government ID
            </FormLabel>
            <Input
              h="42px"
              value={accountData.nic}
              onChange={(e) => setAccountData({ ...accountData, nic: e.target.value })}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Date of Birth
            </FormLabel>
            <Input
              type="date"
              h="42px"
              value={accountData.dob}
              onChange={(e) => setAccountData({ ...accountData, dob: e.target.value })}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Gender
            </FormLabel>
            <Select
              h="42px"
              value={accountData.gender}
              onChange={(e) => setAccountData({ ...accountData, gender: e.target.value })}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Select>
          </FormControl>

          <FormControl>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Blood Group
            </FormLabel>
            <Select
              h="42px"
              placeholder="Select blood group"
              value={accountData.bloodGroup}
              onChange={(e) => setAccountData({ ...accountData, bloodGroup: e.target.value })}
            >
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </Select>
          </FormControl>
        </SimpleGrid>

        <FormControl>
          <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
            Residential Address
          </FormLabel>
          <Textarea
            rows={2}
            placeholder="Street, City, Postal Code"
            value={accountData.address}
            onChange={(e) => setAccountData({ ...accountData, address: e.target.value })}
          />
        </FormControl>

        <HStack justify="flex-end" spacing="12px" pt="8px">
          <Button variant="glass" onClick={syncFromUser} isDisabled={updatingUser}>
            Reset
          </Button>
          <Button type="submit" variant="primaryBlue" isLoading={updatingUser}>
            Save Changes
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default Profile;

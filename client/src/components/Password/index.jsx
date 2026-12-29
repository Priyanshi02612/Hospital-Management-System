import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { AuthContext } from '../../context/AuthContext';
import { UserService } from '../../services/user.service';
import { getErrorMessage } from '../../services/api';

const Password = () => {
  const { userId } = useContext(AuthContext);
  const toast = useToast();

  const [password, setPassword] = useState({ old: '', new: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!password.old || !password.new || !password.confirm) {
      return toast({
        title: 'Please fill in all password fields.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }
    if (password.new.length < 6) {
      return toast({
        title: 'New password must be at least 6 characters long.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }
    if (password.new !== password.confirm) {
      return toast({
        title: 'New password and confirmation do not match.',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }

    try {
      setUpdatingPassword(true);
      const response = await UserService.updatePassword(userId, password);
      if (response.success) {
        toast({
          title: response.message || 'Password updated successfully.',
          status: 'success',
          duration: 3000,
          isClosable: true,
          position: 'top-right',
        });
        setPassword({ old: '', new: '', confirm: '' });
      }
    } catch (error) {
      toast({
        title: getErrorMessage(error, 'Failed to update password.'),
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setUpdatingPassword(false);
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
        Change Password
      </Text>
      <Text fontSize="13px" color="#64748B" mb="20px">
        Use a strong password of at least 6 characters to keep your medical account secure.
      </Text>

      <Divider borderColor="#E2E8F0" mb="20px" />

      <VStack spacing="16px" align="stretch" maxW="480px">
        <FormControl isRequired>
          <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
            Current Password
          </FormLabel>
          <Input
            type={show ? 'text' : 'password'}
            h="42px"
            placeholder="Enter current password"
            value={password.old}
            onChange={(e) => setPassword({ ...password, old: e.target.value })}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
            New Password
          </FormLabel>
          <Input
            type={show ? 'text' : 'password'}
            h="42px"
            placeholder="Enter new password"
            value={password.new}
            onChange={(e) => setPassword({ ...password, new: e.target.value })}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
            Confirm New Password
          </FormLabel>
          <Input
            type={show ? 'text' : 'password'}
            h="42px"
            placeholder="Confirm new password"
            value={password.confirm}
            onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
          />
        </FormControl>

        <Checkbox colorScheme="teal" isChecked={show} onChange={(e) => setShow(e.target.checked)}>
          <Text fontSize="13px" color="#64748B">
            Show passwords
          </Text>
        </Checkbox>

        <HStack spacing="12px" pt="6px">
          <Button
            variant="glass"
            onClick={() => setPassword({ old: '', new: '', confirm: '' })}
            isDisabled={updatingPassword}
          >
            Clear
          </Button>
          <Button type="submit" variant="primaryBlue" isLoading={updatingPassword}>
            Update Password
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default Password;

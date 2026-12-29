import React, { useState } from 'react';
import { Card, CardBody, CardHeader, Flex, useToast, Box, Text } from '@chakra-ui/react';
import AdminInputForm from '../../components/AdminInputForm';
import { UserService } from '../../service/user.service';

const AddNewAdmin = () => {
  const [adminData, setAdminData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    nic: '',
    password: '',
    gender: '',
    dob: '',
  });

  const [addingAdmin, setAddingAdmin] = useState(false);
  const toast = useToast();

  const handleRegisterAdmin = async () => {
    try {
      setAddingAdmin(true);

      const response = await UserService.addNewAdmin(adminData);

      setAdminData({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        nic: '',
        password: '',
        gender: '',
        dob: '',
      });

      toast({
        title: response.message || 'Admin registered successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } catch (error) {
      toast({
        title: error?.response?.data?.error || 'Registration failed',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setAddingAdmin(false);
    }
  };

  return (
    <Box p={{ base: '20px', md: '36px' }} minH="100vh">
      <Card
        maxW="800px"
        mx="auto"
        borderRadius="24px"
        bg="white"
        border="1px solid"
        borderColor="darkSlate.200"
        boxShadow="0 10px 30px rgba(0, 0, 0, 0.05)"
        p={{ base: '16px', md: '28px' }}
      >
        <CardHeader p="0 0 24px 0" borderBottom="1px solid" borderColor="darkSlate.200">
          <Text fontSize="24px" fontWeight="800" color="darkSlate.900">
            Register Sub-Admin
          </Text>
          <Text fontSize="14px" color="darkSlate.500">
            Grant administrative access to hospital management personnel
          </Text>
        </CardHeader>

        <CardBody pt="24px" px="0">
          <AdminInputForm
            adminData={adminData}
            setAdminData={setAdminData}
            addingAdmin={addingAdmin}
            handleRegisterAdmin={handleRegisterAdmin}
          />
        </CardBody>
      </Card>
    </Box>
  );
};

export default AddNewAdmin;

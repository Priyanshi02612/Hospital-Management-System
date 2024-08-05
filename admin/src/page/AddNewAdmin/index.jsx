import React, { useState } from 'react';
import { Card, CardBody, CardHeader, Flex, useToast } from '@chakra-ui/react';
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

      const response = await UserService.addNewAdmin( adminData);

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
        title: response.message,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setAddingAdmin(false);
    }
  };

  return (
    <Flex
      p={{ base: '20px 20px 44px', md: '56px' }}
      h={{ base: `calc(${window.innerHeight}px - 84px)`, md: '100%' }}
      alignItems='center'
      justifyContent='center'
      overflow='auto'
    >
      <Card
        flex='1'
        boxShadow='lg'
        border='1px solid'
        borderColor='#cccccc'
        h={{ base: '100%', md: 'auto' }}
        overflow='auto'
        p='24px'
      >
        <CardHeader
          borderBottom='1px solid'
          borderBottomColor='#cccccc'
          fontSize='24px'
          fontWeight='700'
          color='#205ca6'
        >
          Add new admin
        </CardHeader>

        <CardBody>
          <AdminInputForm
            adminData={adminData}
            setAdminData={setAdminData}
            addingAdmin={addingAdmin}
            handleRegisterAdmin={handleRegisterAdmin}
          />
        </CardBody>
      </Card>
    </Flex>
  );
};

export default AddNewAdmin;

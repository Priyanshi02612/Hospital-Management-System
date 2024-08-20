import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Select,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { UserService } from '../../services/user.service';

const Profile = () => {
  const { user, userId } = useContext(AuthContext);

  const toast = useToast();

  const [accountData, setAccountData] = useState({
    firstname: '',
    lastname: '',
    nic: '',
    phone: '',
    dob: '',
    gender: '',
  });

  const [updatingUser, setUpdatingUser] = useState(false);

  useEffect(() => {
    if (user) {
      setAccountData({
        firstname: user.firstname || '',
        lastname: user.lastname || '',
        nic: user.nic || '',
        phone: user.phone || '',
        dob: user.dob || '',
        gender: user.gender || '',
      });
    }
  }, [user]);

  const handleResetChanges = () => {
    if (user) {
      setAccountData({
        firstname: user.firstname || '',
        lastname: user.lastname || '',
        nic: user.nic || '',
        phone: user.phone || '',
        dob: user.dob || '',
        gender: user.gender || '',
      });
    }
  };

  const handleSaveChanges = async () => {
    const requiredFields = [
      'firstname',
      'lastname',
      'phone',
      'gender',
      'dob',
      'nic',
    ];

    const missingFields = requiredFields.filter(
      (field) => !accountData[field]
    );

    if (missingFields.length > 0) {
      return toast({
        title: 'All fields are required.',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }

    try {
      setUpdatingUser(true);

      const response = await UserService.updateUser(userId, accountData);

      if (response.success === true) {
        toast({
          title: response.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });
      }
    } catch (error) {
      toast({
        title: error.response.data.message,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setUpdatingUser(false);
    }
  };

  return (
    <Card boxShadow='lg' border='1px solid' borderColor='#cccccc'>
      <CardHeader
        borderBottom='1px solid'
        borderBottomColor='#cccccc'
        fontSize='24px'
        fontWeight='700'
      >
        Account Details
      </CardHeader>

      <CardBody>
        <Flex
          gap='8px'
          alignItems='center'
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl mt='12px'>
            <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
              First name
            </FormLabel>

            <Input
              type='text'
              placeholder='Enter first name'
              borderWidth='0px 0px 2px 0px'
              borderRadius='0'
              _focusVisible={{
                borderBottomColor: '#3dacbe',
              }}
              value={accountData.firstname}
              onChange={(e) =>
                setAccountData({
                  ...accountData,
                  firstname: e.target.value,
                })
              }
            />
          </FormControl>

          <FormControl mt='12px'>
            <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
              Last name
            </FormLabel>

            <Input
              type='text'
              placeholder='Enter last name'
              borderWidth='0px 0px 2px 0px'
              borderRadius='0'
              _focusVisible={{
                borderBottomColor: '#3dacbe',
              }}
              value={accountData.lastname}
              onChange={(e) =>
                setAccountData({
                  ...accountData,
                  lastname: e.target.value,
                })
              }
            />
          </FormControl>
        </Flex>

        <Flex
          alignItems='center'
          gap='8px'
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl mt='12px'>
            <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
              Email
            </FormLabel>

            <Input
              type='text'
              placeholder='Enter email'
              borderWidth='0px 0px 2px 0px'
              borderRadius='0'
              _focusVisible={{
                borderBottomColor: '#3dacbe',
              }}
              defaultValue={user?.email}
              disabled
            />
          </FormControl>

          <FormControl mt='12px'>
            <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
              Phone
            </FormLabel>

            <Input
              type='text'
              placeholder='Enter phone'
              borderWidth='0px 0px 2px 0px'
              borderRadius='0'
              _focusVisible={{
                borderBottomColor: '#3dacbe',
              }}
              value={accountData.phone}
              onChange={(e) =>
                setAccountData({
                  ...accountData,
                  phone: e.target.value,
                })
              }
            />
          </FormControl>
        </Flex>

        <Flex
          alignItems='center'
          gap='8px'
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl mt='12px'>
            <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
              NIC
            </FormLabel>

            <Input
              type='text'
              placeholder='Enter nic'
              borderWidth='0px 0px 2px 0px'
              borderRadius='0'
              _focusVisible={{
                borderBottomColor: '#3dacbe',
              }}
              value={accountData.nic}
              onChange={(e) =>
                setAccountData({
                  ...accountData,
                  nic: e.target.value,
                })
              }
            />
          </FormControl>

          <FormControl mt='12px'>
            <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
              Date of birth
            </FormLabel>

            <Input
              type='date'
              borderWidth='0px 0px 2px 0px'
              borderRadius='0'
              _focusVisible={{
                borderBottomColor: '#3dacbe',
              }}
              value={accountData?.dob ? accountData.dob.split('T')[0] : ''}
              onChange={(e) =>
                setAccountData({
                  ...accountData,
                  dob: e.target.value,
                })
              }
            />
          </FormControl>
        </Flex>

        <FormControl mt='12px' w={{ base: '100%', md: '50%' }}>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Gender
          </FormLabel>

          <Select
            value={accountData.gender}
            onChange={(e) =>
              setAccountData({
                ...accountData,
                gender: e.target.value,
              })
            }
          >
            <option value=''>Select gender</option>
            <option value='male'>Male</option>
            <option value='female'>Female</option>
          </Select>
        </FormControl>
      </CardBody>

      <CardFooter
        display='flex'
        gap='12px'
        justifyContent='end'
        flexDir={{ base: 'column', md: 'row' }}
      >
        <Button
          borderRadius='20px'
          border='none'
          fontWeight='bold'
          fontSize='20px'
          letterSpacing='2px'
          bg='#282828'
          color='white'
          _hover={{
            bg: 'black',
          }}
          onClick={handleResetChanges}
        >
          Reset changes
        </Button>

        <Button
          borderRadius='20px'
          border='none'
          fontWeight='bold'
          fontSize='20px'
          letterSpacing='2px'
          bg='#282828'
          color='white'
          _hover={{
            bg: 'black',
          }}
          isLoading={updatingUser}
          onClick={handleSaveChanges}
        >
          Save changes
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Profile;

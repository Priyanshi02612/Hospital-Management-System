import {
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Flex,
  FormControl,
  FormLabel,
  Image,
  Input,
  Select,
  Text,
  useToast,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useState } from 'react';
import userAvatar from '../../assets/user_avatar.png';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router';
import { UserService } from '../../services/user.service';

const MyAccount = () => {
  const { user, handleLogoutUser, userId, token } = useContext(AuthContext);
  const navigate = useNavigate();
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
    try {
      setUpdatingUser(true);

      const response = await UserService.updateUser(userId, token, accountData);

      if (response.success === true) {
        toast({
          title: response.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });
      }

      setAccountData({
        firstname: '',
        lastname: '',
        nic: '',
        phone: '',
        dob: '',
        gender: '',
      });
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
    <Flex
      my={{ base: '0px', xl: '40px' }}
      p={{ base: '40px', xl: '50px 100px' }}
      gap='20px'
      flexDir={{ base: 'column', md: 'row' }}
    >
      <Flex flexDir='column' alignItems='center' maxW='380px'>
        <Card boxShadow='lg' border='1px solid' borderColor='#cccccc'>
          <CardHeader
            borderBottom='1px solid'
            borderBottomColor='#cccccc'
            fontSize='24px'
            fontWeight='700'
          >
            Profile Picture
          </CardHeader>

          <CardBody
            display='flex'
            flexDir='column'
            gap='12px'
            alignItems='center'
          >
            <Image flex='1' src={userAvatar} w='240px' borderRadius='50%' />

            <Text fontSize='20px' fontWeight='600'>
              Hello, {user?.firstname} {user?.lastname}!
            </Text>

            <Button
              mt='24px'
              w='fit-content'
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
              onClick={() => {
                handleLogoutUser();
                navigate('/');
              }}
            >
              Log out
            </Button>
          </CardBody>
        </Card>
      </Flex>

      <Box flex='1'>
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
      </Box>
    </Flex>
  );
};

export default MyAccount;

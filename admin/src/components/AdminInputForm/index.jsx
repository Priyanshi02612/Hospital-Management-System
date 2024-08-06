import React from 'react';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Select,
} from '@chakra-ui/react';

const AdminInputForm = ({
  adminData,
  setAdminData,
  handleRegisterAdmin,
  addingAdmin,
}) => {

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleRegisterAdmin();
    }
  };

  return (
    <Box>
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
            value={adminData.firstname}
            onChange={(e) =>
              setAdminData({ ...adminData, firstname: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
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
            value={adminData.lastname}
            onChange={(e) =>
              setAdminData({ ...adminData, lastname: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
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
            value={adminData.email}
            onChange={(e) =>
              setAdminData({ ...adminData, email: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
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
            value={adminData.phone}
            onChange={(e) =>
              setAdminData({ ...adminData, phone: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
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
            value={adminData.nic}
            onChange={(e) =>
              setAdminData({ ...adminData, nic: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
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
            value={adminData.dob}
            onChange={(e) =>
              setAdminData({ ...adminData, dob: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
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
            Gender
          </FormLabel>

          <Select
            _focusVisible={{
              borderColor: '#3dacbe',
              boxShadow: '0 0 0 1px #3dacbe',
            }}
            value={adminData.gender}
            onChange={(e) =>
              setAdminData({ ...adminData, gender: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
          >
            <option value=''>Select gender</option>
            <option value='male'>Male</option>
            <option value='female'>Female</option>
          </Select>
        </FormControl>

        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Password
          </FormLabel>

          <Input
            type='text'
            placeholder='Enter password'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
            value={adminData.password}
            onChange={(e) =>
              setAdminData({ ...adminData, password: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
          />
        </FormControl>
      </Flex>

      <Box textAlign={{ base: 'center', md: 'end' }} mt='64px'>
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
          isLoading={addingAdmin}
          onKeyDown={(event) => handleKeyPress(event)}
          onClick={handleRegisterAdmin}
        >
          Add admin
        </Button>
      </Box>
    </Box>
  );
};

export default AdminInputForm;

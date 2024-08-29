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

const departments = [
  'pediatrics',
  'orthopedics',
  'cardiology',
  'neurology',
  'oncology',
  'radiology',
  'physical Therapy',
  'dermatology',
  'ent',
];

const DoctorInputForm = ({
  doctorData,
  setDoctorData,
  handleRegisterDoctor,
  addingDoctor,
}) => {
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleRegisterDoctor();
    }
  };
  return (
    <Box flex='1'>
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
            value={doctorData.firstname}
            onChange={(e) =>
              setDoctorData({ ...doctorData, firstname: e.target.value })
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
            value={doctorData.lastname}
            onChange={(e) =>
              setDoctorData({ ...doctorData, lastname: e.target.value })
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
            value={doctorData.email}
            onChange={(e) =>
              setDoctorData({ ...doctorData, email: e.target.value })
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
            value={doctorData.phone}
            onChange={(e) =>
              setDoctorData({ ...doctorData, phone: e.target.value })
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
            value={doctorData.nic}
            onChange={(e) =>
              setDoctorData({ ...doctorData, nic: e.target.value })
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
            value={doctorData.dob}
            onChange={(e) =>
              setDoctorData({ ...doctorData, dob: e.target.value })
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
            value={doctorData.gender}
            onChange={(e) =>
              setDoctorData({ ...doctorData, gender: e.target.value })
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
            Fees
          </FormLabel>

          <Input
            type='number'
            placeholder='Enter consultation fees'
            borderWidth='0px 0px 2px 0px'
            borderRadius='0'
            _focusVisible={{
              borderBottomColor: '#3dacbe',
            }}
            value={doctorData.fees}
            onChange={(e) =>
              setDoctorData({ ...doctorData, fees: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
          />
        </FormControl>
      </Flex>

      <Flex w={{ base: '100%', lg: '50%' }}>
        <FormControl mt='12px'>
          <FormLabel fontSize='18px' color='#1a60ac' fontWeight='700'>
            Department
          </FormLabel>

          <Select
            value={doctorData.doctorDepartment}
            onChange={(e) =>
              setDoctorData({ ...doctorData, doctorDepartment: e.target.value })
            }
            onKeyDown={(event) => handleKeyPress(event)}
          >
            <option value=''>Select department</option>
            {departments.map((department, index) => (
              <option value={department} key={index}>
                {department}
              </option>
            ))}
          </Select>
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
          isLoading={addingDoctor}
          onClick={handleRegisterDoctor}
          onKeyDown={(event) => handleKeyPress(event)}
        >
          Register new doctor
        </Button>
      </Box>
    </Box>
  );
};

export default DoctorInputForm;

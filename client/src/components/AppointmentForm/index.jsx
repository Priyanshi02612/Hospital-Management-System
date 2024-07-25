import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Image,
  Input,
  Select,
  Text,
  Textarea,
} from '@chakra-ui/react';
import React from 'react';
import appointmentImage from '../../assets/services.png';

const departments = [
  'Pediatrics',
  'Orthopedics',
  'Cardiology',
  'Neurology',
  'Oncology',
  'Radiology',
  'Physical Therapy',
  'Dermatology',
  'ENT',
];
const AppointmentForm = () => {
  return (
    <Flex
      gap={{ base: '0px', xl: '50px' }}
      alignItems={{ base: 'normal', xl: 'center' }}
      flexDir={{ base: 'column-reverse', xl: 'row' }}
    >
      <Image
        src={appointmentImage}
        className='animated-image'
        width='500px'
        alignSelf='center'
      />

      <Box flex='1'>
        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl position='relative' px='12px'>
            <FormLabel htmlFor='fname' fontSize='20px'>
              First name
            </FormLabel>

            <Input type='text' id='fname' borderColor='#7f8d96' />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='lname' fontSize='20px'>
              Last name
            </FormLabel>

            <Input type='text' id='lname' borderColor='#7f8d96' />
          </FormControl>
        </Flex>

        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl px='12px'>
            <FormLabel htmlFor='email' fontSize='20px'>
              Email
            </FormLabel>

            <Input type='text' id='email' borderColor='#7f8d96' />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='phone' fontSize='20px'>
              Phone
            </FormLabel>

            <Input type='text' id='phone' borderColor='#7f8d96' />
          </FormControl>
        </Flex>

        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl px='12px'>
            <FormLabel htmlFor='nic' fontSize='20px'>
              NIC
            </FormLabel>

            <Input type='text' id='nic' borderColor='#7f8d96' />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='dob'>Date of Birth</FormLabel>

            <Input type='date' id='dob' borderColor='#7f8d96' />
          </FormControl>
        </Flex>

        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl px='12px'>
            <FormLabel htmlFor='gender' fontSize='20px'>
              Gender
            </FormLabel>

            <Select>
              <option value=''>Select gender</option>
              <option value='male'>Male</option>
              <option value='female'>Female</option>
            </Select>
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='appointmentDate' fontSize='20px'>
              Appointment date
            </FormLabel>

            <Input type='date' id='appointmentDate' borderColor='#7f8d96' />
          </FormControl>
        </Flex>

        <Flex
          gap={{ base: '0', md: '8px' }}
          flexDir={{ base: 'column', md: 'row' }}
        >
          <FormControl px='12px'>
            <FormLabel htmlFor='gender' fontSize='20px'>
              Department
            </FormLabel>

            <Select>
              <option value=''>Select department</option>
              {departments.map((department, index) => (
                <option value='male' key={index}>
                  {department}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='gender' fontSize='20px'>
              Doctor
            </FormLabel>

            <Select>
              <option value=''>Select doctor</option>
            </Select>
          </FormControl>
        </Flex>

        <FormControl px='12px'>
          <FormLabel htmlFor='address' fontSize='20px'>
            Address
          </FormLabel>

          <Textarea id='address' borderColor='#7f8d96' />
        </FormControl>

        <Box mt='12px' ps='12px'>
          <Checkbox alignItems='center'>Have you visited before?</Checkbox>
        </Box>

        <Box textAlign='right' px='12px'>
          <Button
            mt='12px'
            size='lg'
            fontWeight='bold'
            fontSize='20px'
            letterSpacing='2px'
            bg='linear-gradient(140deg, #9083d5, #271776ca)'
            color='white'
            _hover={{
              bg: 'linear-gradient(140deg, #271776ca, #9083d5)',
            }}
          >
            Get Appointment
          </Button>
        </Box>
      </Box>
    </Flex>
  );
};

export default AppointmentForm;

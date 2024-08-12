import {
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  Select,
  Text,
} from '@chakra-ui/react';
import React, { useContext } from 'react';
import { AppointmentContext } from '../../context/AppointmentContext';

const PatientModal = ({ isModalOpen, setIsModalOpen, handleSavePatient }) => {
  const { appointmentData, setAppointmentData, gettingAppointment } =
    useContext(AppointmentContext);

  return (
    <Modal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      size={{ base: 'xs', md: 'xl' }}
      isCentered
    >
      <ModalOverlay />

      <ModalContent p='20px'>
        <ModalBody className='arsenal-sc'>
          <Text
            color='#205ca6'
            fontWeight='600'
            textAlign='center'
            fontSize='24px'
          >
            Patient Details
          </Text>

          <Flex
            mt='20px'
            gap={{ base: '0', md: '8px' }}
            flexDir={{ base: 'column', md: 'row' }}
          >
            <FormControl position='relative' px='12px'>
              <FormLabel htmlFor='fname' fontSize='20px'>
                First name
              </FormLabel>

              <Input
                type='text'
                id='fname'
                borderColor='#7f8d96'
                value={appointmentData.firstname}
                onChange={(e) =>
                  setAppointmentData({
                    ...appointmentData,
                    firstname: e.target.value,
                  })
                }
              />
            </FormControl>

            <FormControl px='12px'>
              <FormLabel htmlFor='lname' fontSize='20px'>
                Last name
              </FormLabel>

              <Input
                type='text'
                id='lname'
                borderColor='#7f8d96'
                value={appointmentData.lastname}
                onChange={(e) =>
                  setAppointmentData({
                    ...appointmentData,
                    lastname: e.target.value,
                  })
                }
              />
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

              <Input
                type='text'
                id='email'
                borderColor='#7f8d96'
                value={appointmentData.email}
                onChange={(e) =>
                  setAppointmentData({
                    ...appointmentData,
                    email: e.target.value,
                  })
                }
              />
            </FormControl>

            <FormControl px='12px'>
              <FormLabel htmlFor='phone' fontSize='20px'>
                Phone
              </FormLabel>

              <Input
                type='text'
                id='phone'
                borderColor='#7f8d96'
                value={appointmentData.phone}
                onChange={(e) =>
                  setAppointmentData({
                    ...appointmentData,
                    phone: e.target.value,
                  })
                }
              />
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

              <Input
                type='text'
                id='nic'
                borderColor='#7f8d96'
                value={appointmentData.nic}
                onChange={(e) =>
                  setAppointmentData({
                    ...appointmentData,
                    nic: e.target.value,
                  })
                }
              />
            </FormControl>

            <FormControl px='12px'>
              <FormLabel htmlFor='dob' fontSize='20px'>
                Date of Birth
              </FormLabel>

              <Input
                type='date'
                id='dob'
                borderColor='#7f8d96'
                value={
                  appointmentData?.dob ? appointmentData.dob.split('T')[0] : ''
                }
                onChange={(e) =>
                  setAppointmentData({
                    ...appointmentData,
                    dob: e.target.value,
                  })
                }
              />
            </FormControl>
          </Flex>

          <FormControl px='12px'>
            <FormLabel htmlFor='gender' fontSize='20px'>
              Gender
            </FormLabel>

            <Select
              value={appointmentData.gender}
              onChange={(e) =>
                setAppointmentData({
                  ...appointmentData,
                  gender: e.target.value,
                })
              }
            >
              <option value=''>Select gender</option>
              <option value='male'>Male</option>
              <option value='female'>Female</option>
            </Select>
          </FormControl>
        </ModalBody>

        <Flex gap='20px' mt='20px'>
          <Button
            flex='1'
            border='none'
            letterSpacing='2px'
            bg='#1a60ac'
            color='white'
            _hover={{
              bg: '#3dacbe',
            }}
            onClick={() => {
              setIsModalOpen(false);
            }}
          >
            Cancle
          </Button>

          <Button
            flex='1'
            border='none'
            letterSpacing='2px'
            bg='#1a60ac'
            color='white'
            _hover={{
              bg: '#3dacbe',
            }}
            isLoading={gettingAppointment}
            onClick={handleSavePatient}
          >
            Save
          </Button>
        </Flex>
      </ModalContent>
    </Modal>
  );
};

export default PatientModal;

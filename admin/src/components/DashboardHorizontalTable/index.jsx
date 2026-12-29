import React, { useState } from 'react';
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Icon,
  Select,
  useMediaQuery,
  Tag,
  Flex,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  useDisclosure,
  Button,
  Text,
  useToast,
} from '@chakra-ui/react';
import { RiCheckboxCircleFill, RiCloseCircleFill } from 'react-icons/ri';
import { FaTrashCan } from 'react-icons/fa6';
import moment from 'moment';
import { UserService } from '../../service/user.service';

const DashboardHorizontalTable = ({
  appointments,
  handleStatusUpdate,
  setAppointments,
}) => {
  const [isLargestScreen] = useMediaQuery('(min-width: 2560px)');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [appointmentId, setAppointmentId] = useState('');
  const [deletingAppointment, setDeletingAppointment] = useState(false);

  const toast = useToast();

  const handleDelete = async () => {
    try {
      setDeletingAppointment(true);

      const response = await UserService.deleteAppointment(appointmentId);

      setAppointments((prevState) =>
        prevState.filter((appointment) => appointment._id !== appointmentId)
      );

      toast({
        title: response.message,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });

      onClose();
    } catch (error) {
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setDeletingAppointment(false);
    }
  };

  return (
    <>
      <TableContainer
        mt='12px'
        maxH={{
          base: 'auto',
          lg: '684px',
          xl: '290px',
          '2xl': '400px',
        }}
        overflowY='auto'
        style={{
          scrollbarWidth: 'thin',
          maxHeight: isLargestScreen && '800px',
        }}
      >
        <Table variant='striped'>
          <Thead>
            <Tr>
              <Th>Patient</Th>
              <Th>Date</Th>
              <Th>Doctor</Th>
              <Th>Department</Th>
              <Th>Status</Th>
              <Th>Payment</Th>
              <Th>Visited</Th>
            </Tr>
          </Thead>

          <Tbody>
            {appointments?.map((appointment, index) => (
              <Tr key={index}>
                <Td>
                  {appointment.firstname} {appointment.lastname}
                </Td>

                <Td>{moment(appointment.appointmentDate).format('L')}</Td>

                <Td>
                  {appointment.doctor.firstname} {appointment.doctor.lastname}
                </Td>

                <Td>{appointment.department}</Td>

                <Td>
                  <Select
                    border='0'
                    defaultValue={appointment.status}
                    onChange={(e) =>
                      handleStatusUpdate(e.target.value, appointment._id)
                    }
                    color={
                      appointment.status === 'pending'
                        ? '#ff7d00'
                        : appointment.status === 'accepted'
                        ? 'green'
                        : 'red'
                    }
                    fontSize='18px'
                    fontWeight='600'
                    _focusVisible={{
                      border: '0',
                    }}
                    cursor='pointer'
                  >
                    <option
                      value='pending'
                      style={{ color: '#4a4a4a', fontWeight: '600' }}
                      disabled={
                        appointment.status === 'accepted' ||
                        appointment.status === 'rejected'
                      }
                    >
                      Pending
                    </option>

                    <option
                      value='accepted'
                      style={{ color: '#4a4a4a', fontWeight: '600' }}
                      disabled={appointment.status === 'rejected'}
                    >
                      Accepted
                    </option>

                    <option
                      value='confirmed'
                      style={{ color: '#4a4a4a', fontWeight: '600' }}
                    >
                      Confirmed
                    </option>

                    <option
                      value='completed'
                      style={{ color: '#4a4a4a', fontWeight: '600' }}
                    >
                      Completed
                    </option>

                    <option
                      value='rescheduled'
                      style={{ color: '#4a4a4a', fontWeight: '600' }}
                    >
                      Rescheduled
                    </option>

                    <option
                      value='cancelled'
                      style={{ color: '#4a4a4a', fontWeight: '600' }}
                    >
                      Cancelled
                    </option>

                    <option
                      value='rejected'
                      style={{ color: '#4a4a4a', fontWeight: '600' }}
                    >
                      Rejected
                    </option>
                  </Select>
                </Td>

                <Td>
                  <Tag
                    fontWeight='600'
                    colorScheme={appointment.isPaid === true ? 'green' : 'red'}
                    fontSize={{ base: '14px', xl: '20px' }}
                  >
                    {appointment.isPaid === true ? 'Success' : 'Pending'}
                  </Tag>
                </Td>

                <Td>
                  <Flex gap='12px'>
                    <Icon
                      as={
                        appointment.hasVisited === true
                          ? RiCheckboxCircleFill
                          : RiCloseCircleFill
                      }
                      color={appointment.hasVisited === true ? 'green' : 'red'}
                    />

                    <Icon
                      as={FaTrashCan}
                      w={{ base: '14px', xl: '16px' }}
                      h={{ base: '14px', xl: '16px' }}
                      cursor='pointer'
                      onClick={() => {
                        setAppointmentId(appointment._id);
                        onOpen();
                      }}
                    />
                  </Flex>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />

        <ModalContent bg='transparent !important' boxShadow='none'>
          <ModalBody
            className='arsenal-sc'
            display='flex'
            alignItems='center'
            justifyContent='center'
            flexDir='column'
            gap='40px'
            p='32px 60px !important'
            bg='#f3f3f3'
            borderRadius='20px'
            boxShadow='lg'
          >
            <Flex
              flexDir='column'
              gap='20px'
              alignItems='center'
              justifyContent='center'
            >
              <Icon as={FaTrashCan} w='40px' h='40px' color='#1a60ac' />

              <Text fontSize='20px' fontWeight='600' textAlign='center'>
                Are you sure you want to delete this appointment?
              </Text>
            </Flex>

            <Flex gap='20px'>
              <Button
                flex='1'
                border='none'
                letterSpacing='2px'
                bg='#1a60ac'
                color='white'
                _hover={{
                  bg: '#3dacbe',
                }}
                onClick={onClose}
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
                isLoading={deletingAppointment}
                onClick={handleDelete}
              >
                Yes
              </Button>
            </Flex>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default DashboardHorizontalTable;

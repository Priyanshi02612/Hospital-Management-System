import React, { useState } from 'react';
import {
  Table,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Icon,
  Select,
  useDisclosure,
  useToast,
  Tag,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  Flex,
  Button,
  Text,
} from '@chakra-ui/react';
import { RiCheckboxCircleFill, RiCloseCircleFill } from 'react-icons/ri';
import { FaTrashCan } from 'react-icons/fa6';
import moment from 'moment';
import { UserService } from '../../service/user.service';

const DashboardVerticalTable = ({
  appointments,
  setAppointments,
  handleStatusUpdate,
}) => {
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
      <TableContainer mt='12px' maxH='594px' overflowY='auto'>
        {appointments?.map((appointment, index) => (
          <Table mt='12px' key={index} bg='#f3f3f3' borderRadius='12px'>
            <Tbody>
              <Tr>
                <Th>Patient:</Th>

                <Td>
                  {appointment.firstname} {appointment.lastname}
                </Td>
              </Tr>

              <Tr>
                <Th>Date:</Th>

                <Td>{moment(appointment.appointmentDate).format('L')}</Td>
              </Tr>

              <Tr>
                <Th>Doctor:</Th>

                <Td>
                  {appointment.doctor.firstname} {appointment.doctor.lastname}
                </Td>
              </Tr>

              <Tr>
                <Th>Department:</Th>

                <Td>{appointment.department}</Td>
              </Tr>

              <Tr>
                <Th>Status:</Th>

                <Td px='0'>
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
              </Tr>

              <Tr>
                <Th>Payment</Th>

                <Td>
                  <Tag
                    fontWeight='600'
                    colorScheme={appointment.isPaid === true ? 'green' : 'red'}
                    fontSize={{ base: '14px', xl: '20px' }}
                  >
                    {appointment.isPaid === true ? 'Success' : 'Pending'}
                  </Tag>
                </Td>
              </Tr>

              <Tr>
                <Th borderBottom='0'>Visited:</Th>

                <Td borderBottom='0'>
                  <Flex justifyContent='space-between'>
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
                      w='18px'
                      h='18px'
                      me='12px'
                      cursor='pointer'
                      onClick={() => {
                        setAppointmentId(appointment._id);
                        onOpen();
                      }}
                    />
                  </Flex>
                </Td>
              </Tr>
            </Tbody>
          </Table>
        ))}
      </TableContainer>

      <Modal isOpen={isOpen} onClose={onClose} size='xs' isCentered>
        <ModalOverlay />

        <ModalContent bg='transparent !important' boxShadow='none'>
          <ModalBody
            className='arsenal-sc'
            display='flex'
            alignItems='center'
            justifyContent='center'
            flexDir='column'
            gap='40px'
            p='20px !important'
            bg='#f3f3f3'
            borderRadius='20px'
            boxShadow='lg'
          >
            <Flex
              flexDir='column'
              gap='12px'
              alignItems='center'
              justifyContent='center'
            >
              <Icon as={FaTrashCan} w='20px' h='20px' color='#1a60ac' />

              <Text fontSize='18px' fontWeight='600' textAlign='center'>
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

export default DashboardVerticalTable;

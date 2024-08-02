import React from 'react';
import {
  Table,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Icon,
  Select,
} from '@chakra-ui/react';
import { RiCheckboxCircleFill, RiCloseCircleFill } from 'react-icons/ri';
import moment from 'moment';

const DashboardVerticalTable = ({ appointments, handleStatusUpdate }) => {

  return (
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
                    value='rejected'
                    style={{ color: '#4a4a4a', fontWeight: '600' }}
                  >
                    Rejected
                  </option>
                </Select>
              </Td>
            </Tr>

            <Tr>
              <Th borderBottom='0'>Visited:</Th>

              <Td borderBottom='0'>
                <Icon
                  as={
                    appointment.hasVisited === true
                      ? RiCheckboxCircleFill
                      : RiCloseCircleFill
                  }
                  color={appointment.hasVisited === true ? 'green' : 'red'}
                />
              </Td>
            </Tr>
          </Tbody>
        </Table>
      ))}
    </TableContainer>
  );
};

export default DashboardVerticalTable;

import React from 'react';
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
} from '@chakra-ui/react';
import { RiCheckboxCircleFill, RiCloseCircleFill } from 'react-icons/ri';
import moment from 'moment';

const DashboardHorizontalTable = ({ appointments, handleStatusUpdate }) => {
  const [isLargestScreen] = useMediaQuery('(min-width: 2560px)');
  return (
    <TableContainer
      mt='12px'
      maxH={{
        base: 'auto',
        lg: '684px',
        xl: '290px',
        '2xl': '480px',
      }}
      overflowY='auto'
      style={{ scrollbarWidth: 'thin', maxHeight: isLargestScreen && '800px' }}
    >
      <Table variant='striped'>
        <Thead>
          <Tr>
            <Th>Patient</Th>
            <Th>Date</Th>
            <Th>Doctor</Th>
            <Th>Department</Th>
            <Th>Status</Th>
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
                    value='rejected'
                    style={{ color: '#4a4a4a', fontWeight: '600' }}
                  >
                    Rejected
                  </option>
                </Select>
              </Td>

              <Td>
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
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

export default DashboardHorizontalTable;

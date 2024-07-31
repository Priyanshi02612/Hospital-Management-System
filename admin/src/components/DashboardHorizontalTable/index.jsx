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
} from '@chakra-ui/react';
import { RiCheckboxCircleFill, RiCloseCircleFill } from 'react-icons/ri';

const DashboardHorizontalTable = () => {
  const [status, setStatus] = useState('pending');

  return (
    <TableContainer mt='12px'>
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
          <Tr>
            <Td>John Doe</Td>
            <Td>2022-01-01</Td>
            <Td>Dr. Smith</Td>
            <Td>Cardiology</Td>
            <Td>
              <Select
                border='0'
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                color={
                  status === 'pending'
                    ? '#ff7d00'
                    : status === 'accepted'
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
                >
                  Pending
                </option>
                <option
                  value='accepted'
                  style={{ color: '#4a4a4a', fontWeight: '600' }}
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
              <Icon as={RiCheckboxCircleFill} color='green' />
              <Icon as={RiCloseCircleFill} color='red' />
            </Td>
          </Tr>
        </Tbody>
      </Table>
    </TableContainer>
  );
};

export default DashboardHorizontalTable;

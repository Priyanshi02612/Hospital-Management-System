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
} from '@chakra-ui/react';
import { RiCheckboxCircleFill, RiCloseCircleFill } from 'react-icons/ri';

const DashboardVerticalTable = () => {
  const [status, setStatus] = useState('pending');

  return (
    <TableContainer mt='12px'>
      <Table variant='striped'>
        <Tbody>
          <Tr>
            <Th>Patient:</Th>

            <Td>John Doe</Td>
          </Tr>

          <Tr>
            <Th>Date:</Th>

            <Td>2022-01-01</Td>
          </Tr>

          <Tr>
            <Th>Doctor:</Th>

            <Td>Dr. Smith</Td>
          </Tr>

          <Tr>
            <Th>Department:</Th>

            <Td>Cardiology</Td>
          </Tr>

          <Tr>
            <Th>Status:</Th>

            <Td px='0'>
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
          </Tr>

          <Tr>
            <Th>Visited:</Th>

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

export default DashboardVerticalTable;

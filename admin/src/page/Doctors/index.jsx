import React from 'react';
import {
  Box,
  Card,
  CardBody,
  Flex,
  Image,
  SimpleGrid,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Tr,
} from '@chakra-ui/react';
import doctorImage from '../../assets/doc1.jpg';
import '../../index.css';

const Doctors = () => {
  return (
    <Box p={{ base: '20px 40px 44px', md: '56px' }} h='100%' overflow='auto'>
      <Text fontSize='36px' fontWeight='700' color='#4331d4'>
        Doctors
      </Text>

      <SimpleGrid
        mt='20px'
        columns={{ base: '1', md: '2', lg: '3', xl: '4', '2xl': '5' }}
        spacing='4'
      >
        <Card>
          <CardBody>
            <Flex flexDir='column' alignItems='center' gap='12px'>
              <Image
                src={doctorImage}
                w='200px'
                h='200px'
                p='2px'
                outline='3px solid'
                outlineColor='#c91c63'
                borderRadius='50%'
                objectFit='cover'
              />

              <Text color='#4a5567' fontSize='20px' fontWeight='600'>
                Name
              </Text>
            </Flex>

            <TableContainer>
              <Table variant='unstyled'>
                <Tbody>
                  <Tr>
                    <Th>Email</Th>

                    <Td
                      maxW='128px'
                      overflowX='scroll'
                      style={{ scrollbarWidth: 'none' }}
                    >
                      abc@gmail.com
                    </Td>
                  </Tr>

                  <Tr>
                    <Th>Phone</Th>

                    <Td>1234567890</Td>
                  </Tr>

                  <Tr>
                    <Th>Date of Birth</Th>

                    <Td>DD/MM/YYYY</Td>
                  </Tr>

                  <Tr>
                    <Th>Department</Th>

                    <Td>hbgdsgydhv</Td>
                  </Tr>

                  <Tr>
                    <Th>NIC</Th>

                    <Td>12345674574</Td>
                  </Tr>

                  <Tr>
                    <Th>Gender</Th>

                    <Td>female</Td>
                  </Tr>
                </Tbody>
              </Table>
            </TableContainer>
          </CardBody>
        </Card>
      </SimpleGrid>
    </Box>
  );
};

export default Doctors;

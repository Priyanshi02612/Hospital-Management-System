import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardBody,
  Flex,
  Image,
  SimpleGrid,
  Spinner,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Tr,
  useToast,
} from '@chakra-ui/react';
import doctorImage from '../../assets/doc1.jpg';
import '../../index.css';
import { UserService } from '../../service/user.service';
import noData from '../../assets/no_doctors.png';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [fetchingDoctors, setFetchingDoctors] = useState(false);
  const toast = useToast();

  useEffect(() => {
    const fetchAllDoctors = async () => {
      try {
        setFetchingDoctors(true);

        const response = await UserService.getAllDoctors();
        console.log(response);
        setDoctors(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setTimeout(() => {
          setFetchingDoctors(false);
        }, [1000]);
      }
    };

    fetchAllDoctors();
  }, []);

  return (
    <Box p={{ base: '20px 40px 44px', md: '56px' }} h='100%' overflow='auto'>
      <Text fontSize='36px' fontWeight='700' color='#205ca6'>
        Doctors
      </Text>

      {fetchingDoctors ? (
        <Flex h='90%' alignItems='center' justifyContent='center'>
          <Spinner
            size='lg'
            borderBottomColor='#205ca6'
            borderLeftColor='#205ca6'
          />
        </Flex>
      ) : doctors?.length === 0 ? (
        <Flex
          alignItems='center'
          justifyContent='center'
          h='90%'
          flexDir='column'
        >
          <Image src={noData} w='99px' />

          <Text fontSize='24px' color='#205ca6' fontWeight='600'>
            No Doctors found!
          </Text>
        </Flex>
      ) : (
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
                  outlineColor='#3dacbe'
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
      )}
    </Box>
  );
};

export default Doctors;

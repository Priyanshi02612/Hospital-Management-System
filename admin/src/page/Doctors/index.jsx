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
import '../../index.css';
import { UserService } from '../../service/user.service';
import noData from '../../assets/no_doctors.png';
import { API_BASE_URL } from '../../config';
import moment from 'moment';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [fetchingDoctors, setFetchingDoctors] = useState(false);
  const toast = useToast();

  useEffect(() => {
    const fetchAllDoctors = async () => {
      try {
        setFetchingDoctors(true);

        const response = await UserService.getAllDoctors();
        setDoctors(response.data);
      } catch (error) {
        toast({
          title: 'Error',
          status: 'error',
          duration: 2000,
          isClosable: true,
        });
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
          {doctors.map((doctor, index) => (
            <Card key={index} cursor='default'>
              <CardBody>
                <Flex flexDir='column' alignItems='center' gap='12px'>
                  <Image
                    src={doctor.doctorAvtar.url}
                    w='200px'
                    h='200px'
                    p='2px'
                    outline='3px solid'
                    outlineColor='#3dacbe'
                    borderRadius='50%'
                    objectFit='cover'
                    _hover={{
                      outlineColor: '#205ca6',
                      padding: '4px',
                    }}
                    boxShadow='xl'
                  />

                  <Text color='#4a5567' fontSize='20px' fontWeight='600'>
                    {doctor.firstname} {doctor.lastname}
                  </Text>
                </Flex>

                <TableContainer overflow='hidden'>
                  <Table variant='unstyled'>
                    <Tbody>
                      <Tr>
                        <Th>Email</Th>

                        <Td>
                          <abbr
                            title={doctor.email}
                            style={{
                              textDecoration: 'none',
                            }}
                          >
                            {doctor.email}
                          </abbr>
                        </Td>
                      </Tr>

                      <Tr>
                        <Th>Phone</Th>

                        <Td>{doctor.phone}</Td>
                      </Tr>

                      <Tr>
                        <Th>Date of Birth</Th>

                        <Td>{moment(doctor.dob).format('L')}</Td>
                      </Tr>

                      <Tr>
                        <Th>Department</Th>

                        <Td>{doctor.doctorDepartment}</Td>
                      </Tr>

                      <Tr>
                        <Th>NIC</Th>

                        <Td>{doctor.nic}</Td>
                      </Tr>

                      <Tr>
                        <Th>Gender</Th>

                        <Td>{doctor.gender}</Td>
                      </Tr>
                    </Tbody>
                  </Table>
                </TableContainer>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
};

export default Doctors;

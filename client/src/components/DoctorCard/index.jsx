import { Box, Card, Divider, Flex, Icon, Image, Text } from '@chakra-ui/react';
import React from 'react';
import {
  BiSolidPhone,
  BiMailSend,
  BiSolidMessageRoundedDetail,
} from 'react-icons/bi';
import { FcGraduationCap } from 'react-icons/fc';

const DoctorCard = ({ doctor }) => {
  return (
    <Card
      flex='1'
      p='20px'
      borderRadius='10px'
      border='1px solid'
      borderColor='#e3e8ee'
    >
      <Flex
        gap='20px'
        p='12px'
        flexDir={{ base: 'column', xl: 'row' }}
        alignItems='center'
      >
        <Image
          src={doctor.doctorAvtar.url}
          w='200px'
          p='2px'
          outline='3px solid'
          outlineColor='#3dacbe'
          objectFit='cover'
          _hover={{
            outlineColor: '#205ca6',
            padding: '4px',
          }}
          boxShadow='xl'
        />

        <Flex flexDir='column' gap='8px' justifyContent='center'>
          <Text fontWeight='800' fontSize='32px'>
            Dr. {doctor.firstname} {doctor.lastname}
          </Text>

          <Flex
            gap='8px'
            fontWeight='600'
            color='#7f8d95'
            fontSize='22px'
            alignItems='center'
          >
            <Icon as={FcGraduationCap} />

            <Text>{doctor.doctorDepartment}</Text>

            <Text display={{ base: 'none', md: 'block' }}>|</Text>

            <Text>NIC: {doctor.nic}</Text>
          </Flex>

          <Flex alignItems='center' gap='4px'>
            <Icon as={BiSolidMessageRoundedDetail} w='20px' h='20px' />

            <Text>Hindi , English</Text>
          </Flex>

          <Flex alignItems='center' gap='4px'>
            <Icon as={BiMailSend} w='20px' h='20px' />

            <Text>{doctor.email}</Text>
          </Flex>

          <Flex alignItems='center' gap='4px'>
            <Icon as={BiSolidPhone} w='20px' h='20px' />

            <Text>+91 {doctor.phone}</Text>
          </Flex>
        </Flex>
      </Flex>

      <Divider opacity='1' mt='12px' />

      <Box p='12px'>
        <Text fontSize='20px'>About Doctor</Text>

        <Text>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
          assumenda exercitationem accusamus sit repellendus quo optio dolorum
          corporis corrupti. Quas similique vel minima veniam tenetur obcaecati
          atque magni suscipit laboriosam! Veniam vitae minus nihil cupiditate
          natus provident. Ex illum quasi pariatur odit nisi voluptas illo qui
          ipsum mollitia. Libero, assumenda? Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Dolores assumenda exercitationem
          accusamus sit repellendus quo optio dolorum corporis corrupti. Quas
          similique vel minima veniam tenetur obcaecati atque magni suscipit
          laboriosam! Veniam vitae minus nihil cupiditate natus provident. Ex
          illum quasi pariatur odit nisi voluptas illo qui ipsum mollitia.
          Libero, assumenda?
        </Text>
      </Box>
    </Card>
  );
};

export default DoctorCard;

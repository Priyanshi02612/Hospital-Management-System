import {
  Box,
  Button,
  Card,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Text,
} from '@chakra-ui/react';
import React from 'react';

const BookingCard = () => {
  return (
    <Card
      flex='1'
      p='20px'
      borderRadius='10px'
      border='1px solid'
      borderColor='#e3e8ee'
      h='fit-content'
    >
      <Text fontSize='24px'>Book Appointment</Text>

      <Divider opacity='1' />

      <FormControl>
        <FormLabel>Select a Date:</FormLabel>

        <Input type='date' />
      </FormControl>

      <Flex
        gap='4px'
        justifyContent='end'
        mt='20px'
        color='#205ca6'
        fontWeight='600'
      >
        <Text>Consultation fees:</Text>

        <Text>$200</Text>
      </Flex>

      <Box textAlign='end'>
        <Button
          mt='12px'
          size='sm'
          w='fit-content'
          border='none'
          fontWeight='bold'
          fontSize='18px'
          letterSpacing='2px'
          bg='#205ca6'
          color='white'
          _hover={{
            bg: '#3dacbe',
          }}
        >
          Book Now
        </Button>
      </Box>
    </Card>
  );
};

export default BookingCard;

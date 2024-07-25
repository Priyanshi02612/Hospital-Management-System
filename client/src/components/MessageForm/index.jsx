import React from 'react';
import '../../index.css';
import contactImage from '../../assets/whoweare.png';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Image,
  Input,
  Text,
  Textarea,
} from '@chakra-ui/react';

const MessageForm = () => {
  return (
    <Flex
      p={{ base: '40px 40px', lg: '40px 100px' }}
      flexDir={{ base: 'column', lg: 'row' }}
      gap={{ base: '0', xl: '50px' }}
    >
      <Box flex='1'>
        <Text fontSize='40px' fontWeight='900' color='#7f8d96'>
          Send us a message
        </Text>

        <Box borderRadius='24px' boxShadow='lg' p='12px' bg='#f3f3f3'>
          <Flex
            gap={{ base: '0', md: '12px' }}
            flexDir={{ base: 'column', md: 'row' }}
          >
            <FormControl position='relative' px='12px'>
              <FormLabel htmlFor='fname' fontSize='20px'>
                First name
              </FormLabel>

              <Input type='text' id='fname' borderColor='#7f8d96' />
            </FormControl>

            <FormControl px='12px'>
              <FormLabel htmlFor='lname' fontSize='20px'>
                Last name
              </FormLabel>

              <Input type='text' id='lname' borderColor='#7f8d96' />
            </FormControl>
          </Flex>

          <FormControl px='12px'>
            <FormLabel htmlFor='email' fontSize='20px'>
              Email
            </FormLabel>

            <Input type='text' id='email' borderColor='#7f8d96' />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='phone' fontSize='20px'>
              Phone
            </FormLabel>

            <Input type='text' id='phone' borderColor='#7f8d96' />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='message' fontSize='20px'>
              Message
            </FormLabel>

            <Textarea id='message' borderColor='#7f8d96' />
          </FormControl>

          <Box textAlign='right' px='12px'>
            <Button
              mt='12px'
              size='lg'
              fontWeight='bold'
              fontSize='20px'
              letterSpacing='2px'
              bg='linear-gradient(140deg, #9083d5, #271776ca)'
              color='white'
              _hover={{
                bg: 'linear-gradient(140deg, #271776ca, #9083d5)',
              }}
            >
              Send
            </Button>
          </Box>
        </Box>
      </Box>

      <Flex alignItems='center' justifyContent='center' flex='1'>
        <Image src={contactImage} className='animated-image' w='500px' />
      </Flex>
    </Flex>
  );
};

export default MessageForm;

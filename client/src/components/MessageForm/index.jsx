import React, { useState } from 'react';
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
  useToast,
} from '@chakra-ui/react';
import { MessageService } from '../../services/message.service';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/high-res.css';

const MessageForm = () => {
  const [messageData, setMessageData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    message: '',
  });
  const [sendingMessage, setSendingMessage] = useState(false);

  const toast = useToast();

  const handlePhoneChange = (value) => {
    setMessageData({ ...messageData, phone: value });
  };

  const handleSendMessage = async () => {
    try {
      setSendingMessage(true);
      const response = await MessageService.sendMessage(messageData);

      if (response.success === true) {
        toast({
          title: response.message,
          status: 'success',
          duration: 2000,
          isClosable: true,
        });
      }

      setMessageData({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch (error) {
      toast({
        title: error.response.data.message,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setSendingMessage(false);
    }
  };

  return (
    <Flex
      p={{ base: '40px 0px', lg: '40px 100px' }}
      flexDir={{ base: 'column', lg: 'row' }}
      gap={{ base: '0', xl: '50px' }}
    >
      <Box flex='1'>
        <Text
          fontSize={{ base: '34px', md: '40px' }}
          fontWeight='900'
          color='#7f8d96'
          textAlign={{ base: 'center', md: 'left' }}
        >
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

              <Input
                type='text'
                id='fname'
                borderColor='#7f8d96'
                value={messageData.firstname}
                onChange={(e) =>
                  setMessageData({ ...messageData, firstname: e.target.value })
                }
              />
            </FormControl>

            <FormControl px='12px'>
              <FormLabel htmlFor='lname' fontSize='20px'>
                Last name
              </FormLabel>

              <Input
                type='text'
                id='lname'
                borderColor='#7f8d96'
                value={messageData.lastname}
                onChange={(e) =>
                  setMessageData({ ...messageData, lastname: e.target.value })
                }
              />
            </FormControl>
          </Flex>

          <FormControl px='12px'>
            <FormLabel htmlFor='email' fontSize='20px'>
              Email
            </FormLabel>

            <Input
              type='text'
              id='email'
              borderColor='#7f8d96'
              value={messageData.email}
              onChange={(e) =>
                setMessageData({ ...messageData, email: e.target.value })
              }
            />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='phone' fontSize='20px'>
              Phone
            </FormLabel>

            <PhoneInput
              country={'in'}
              value={messageData.phone}
              onChange={handlePhoneChange}
              inputProps={{
                required: true,
              }}
              dropdownStyle={{
                textAlign: 'left',
              }}
              inputStyle={{
                width: '100%',
                background: 'transparent',
                borderColor: '#7f8d96',
                height: '40px',
                outlineOffset: '2px',
              }}
            />
          </FormControl>

          <FormControl px='12px'>
            <FormLabel htmlFor='message' fontSize='20px'>
              Message
            </FormLabel>

            <Textarea
              id='message'
              borderColor='#7f8d96'
              value={messageData.message}
              onChange={(e) =>
                setMessageData({ ...messageData, message: e.target.value })
              }
            />
          </FormControl>

          <Box textAlign='right' px='12px'>
            <Button
              mt='12px'
              size='lg'
              fontWeight='bold'
              fontSize='20px'
              letterSpacing='2px'
              bg='#1d5ea9'
              color='white'
              _hover={{
                bg: '#053c7a',
              }}
              isLoading={sendingMessage}
              onClick={handleSendMessage}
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

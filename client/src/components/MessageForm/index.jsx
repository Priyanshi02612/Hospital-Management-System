import React, { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  SimpleGrid,
  Text,
  Textarea,
  VStack,
  useToast,
} from '@chakra-ui/react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/high-res.css';
import { LuSend } from 'react-icons/lu';
import { MessageService } from '../../services/message.service';
import { getErrorMessage } from '../../services/api';

const MessageForm = () => {
  const [messageData, setMessageData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [sendingMessage, setSendingMessage] = useState(false);
  const toast = useToast();

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (
      !messageData.firstname.trim() ||
      !messageData.lastname.trim() ||
      !messageData.email.trim() ||
      !messageData.phone.trim() ||
      !messageData.message.trim()
    ) {
      return toast({
        title: 'Please fill in all required fields.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    }

    try {
      setSendingMessage(true);
      const response = await MessageService.sendMessage(messageData);
      toast({
        title: response.message || 'Message sent successfully!',
        status: 'success',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
      setMessageData({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      toast({
        title: getErrorMessage(error, 'Failed to send message.'),
        status: 'error',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setSendingMessage(false);
    }
  };

  return (
    <Box
      as="form"
      onSubmit={handleSendMessage}
      bg="#FFFFFF"
      border="1px solid #E2E8F0"
      borderRadius="12px"
      p={{ base: '20px', md: '32px' }}
      boxShadow="0 4px 18px rgba(16, 43, 80, 0.05)"
    >
      <VStack spacing="18px" align="stretch">
        <Box>
          <Text fontSize="20px" fontWeight="800" color="#102B50">
            Send Us a Message
          </Text>
          <Text fontSize="13px" color="#64748B" mt="2px">
            Our patient support desk responds to all inquiries within 24 hours.
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              First Name
            </FormLabel>
            <Input
              h="44px"
              placeholder="John"
              value={messageData.firstname}
              onChange={(e) => setMessageData({ ...messageData, firstname: e.target.value })}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Last Name
            </FormLabel>
            <Input
              h="44px"
              placeholder="Doe"
              value={messageData.lastname}
              onChange={(e) => setMessageData({ ...messageData, lastname: e.target.value })}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Email Address
            </FormLabel>
            <Input
              type="email"
              h="44px"
              placeholder="john.doe@example.com"
              value={messageData.email}
              onChange={(e) => setMessageData({ ...messageData, email: e.target.value })}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Phone Number
            </FormLabel>
            <PhoneInput
              country="in"
              value={messageData.phone}
              onChange={(val) => setMessageData({ ...messageData, phone: val })}
              inputStyle={{
                width: '100%',
                height: '44px',
                borderRadius: '8px',
                borderColor: '#E2E8F0',
                fontSize: '14px',
              }}
              containerStyle={{ width: '100%' }}
            />
          </FormControl>
        </SimpleGrid>

        <FormControl>
          <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
            Subject
          </FormLabel>
          <Input
            h="44px"
            placeholder="Appointment inquiry, insurance question, feedback..."
            value={messageData.subject}
            onChange={(e) => setMessageData({ ...messageData, subject: e.target.value })}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
            Message
          </FormLabel>
          <Textarea
            rows={4}
            placeholder="How can our medical team assist you?"
            value={messageData.message}
            onChange={(e) => setMessageData({ ...messageData, message: e.target.value })}
          />
        </FormControl>

        <Button
          type="submit"
          variant="primaryBlue"
          size="lg"
          h="48px"
          leftIcon={<LuSend size={16} />}
          isLoading={sendingMessage}
          loadingText="Sending..."
        >
          Send Message
        </Button>
      </VStack>
    </Box>
  );
};

export default MessageForm;

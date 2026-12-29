import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardBody,
  Flex,
  Image,
  SimpleGrid,
  Spinner,
  Text,
  useToast,
  VStack,
  HStack,
  Badge,
  Icon,
  Divider,
} from '@chakra-ui/react';
import userImage from '../../assets/user_avatar.png';
import { UserService } from '../../service/user.service';
import noData from '../../assets/No_Messages.png';
import { FaEnvelope, FaPhone, FaQuoteLeft, FaClock } from 'react-icons/fa';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [fetchingMessages, setFetchingMessages] = useState(false);

  const toast = useToast();

  useEffect(() => {
    const fetchAllMessages = async () => {
      try {
        setFetchingMessages(true);
        const response = await UserService.getAllMessages();
        setMessages(response.messages);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to fetch messages',
          status: 'error',
          duration: 3000,
          isClosable: true,
          position: 'top-right',
        });
      } finally {
        setTimeout(() => {
          setFetchingMessages(false);
        }, 800);
      }
    };

    fetchAllMessages();
  }, []);

  return (
    <Box p={{ base: '20px', md: '36px' }} minH="100vh">
      <VStack align="flex-start" spacing="4px" mb="24px">
        <Text fontSize={{ base: '24px', md: '32px' }} fontWeight="800" color="darkSlate.900">
          Patient Messages & Feedback
        </Text>
        <Text fontSize="14px" color="darkSlate.500">
          Inquiries submitted through the website contact portal
        </Text>
      </VStack>

      {fetchingMessages ? (
        <Flex minH="350px" align="center" justify="center">
          <Spinner size="xl" color="brand.500" />
        </Flex>
      ) : messages && messages.length > 0 ? (
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing="24px">
          {messages.map((msg, index) => (
            <Card
              key={msg._id || index}
              borderRadius="24px"
              bg="white"
              border="1px solid"
              borderColor="darkSlate.200"
              boxShadow="0 10px 30px rgba(0, 0, 0, 0.05)"
              transition="all 0.3s ease"
              _hover={{
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08)',
                borderColor: 'brand.300',
              }}
            >
              <CardBody p="24px">
                <VStack spacing="16px" align="stretch">
                  <HStack justify="space-between" align="center">
                    <HStack spacing="12px">
                      <Image
                        src={userImage}
                        w="48px"
                        h="48px"
                        borderRadius="full"
                        objectFit="cover"
                        border="2px solid"
                        borderColor="brand.400"
                      />
                      <Box>
                        <Text fontSize="17px" fontWeight="800" color="darkSlate.900">
                          {msg.firstname} {msg.lastname}
                        </Text>
                        <HStack spacing="12px" fontSize="13px" color="darkSlate.500">
                          <HStack spacing="4px">
                            <Icon as={FaEnvelope} color="brand.500" />
                            <Text>{msg.email}</Text>
                          </HStack>
                          <HStack spacing="4px">
                            <Icon as={FaPhone} color="brand.500" />
                            <Text>{msg.phone}</Text>
                          </HStack>
                        </HStack>
                      </Box>
                    </HStack>
                    <Badge colorScheme="teal" borderRadius="full" px="10px" py="4px" fontSize="11px">
                      New Inquiry
                    </Badge>
                  </HStack>

                  <Box p="16px" bg="darkSlate.50" borderRadius="16px" border="1px solid" borderColor="darkSlate.200" position="relative">
                    <Icon as={FaQuoteLeft} color="brand.200" w="18px" h="18px" mb="8px" />
                    <Text fontSize="14px" color="darkSlate.800" lineHeight="1.6" pl="4px">
                      {msg.message}
                    </Text>
                  </Box>
                </VStack>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      ) : (
        <Flex align="center" justify="center" direction="column" minH="350px">
          <Image src={noData} w="120px" mb="12px" opacity="0.7" />
          <Text fontSize="20px" color="darkSlate.800" fontWeight="700">
            No Messages Found
          </Text>
        </Flex>
      )}
    </Box>
  );
};

export default Messages;

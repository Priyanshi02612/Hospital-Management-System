import React, { useContext, useEffect, useState } from 'react';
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
import userImage from '../../assets/user_avatar.png';
import { UserService } from '../../service/user.service';
import { AuthContext } from '../../context/AuthContext';
import noData from '../../assets/No_Messages.png';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [fetchingMessages, setFetchingMessages] = useState(false);

  const { token } = useContext(AuthContext);
  const toast = useToast();

  useEffect(() => {
    const fetchAllMessages = async () => {
      try {
        setFetchingMessages(true);

        const response = await UserService.getAllMessages(token);
        setMessages(response.messages);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to fetch messages',
          status: 'error',
          duration: 2000,
          isClosable: true,
        });
      } finally {
        setTimeout(() => {
          setFetchingMessages(false);
        }, [1000]);
      }
    };

    fetchAllMessages();
  }, []);

  return (
    <Box p={{ base: '20px 20px 44px', md: '56px' }} h='100%' overflow='auto'>
      <Text fontSize='36px' fontWeight='700' color='#205ca6'>
        Messages
      </Text>

      {fetchingMessages ? (
        <Flex h='90%' alignItems='center' justifyContent='center'>
          <Spinner
            size='lg'
            borderBottomColor='#205ca6'
            borderLeftColor='#205ca6'
          />
        </Flex>
      ) : messages?.length === 0 ? (
        <Flex
          alignItems='center'
          justifyContent='center'
          h='90%'
          flexDir='column'
        >
          <Image src={noData} />

          <Text fontSize='24px' color='#205ca6' fontWeight='600'>
            No Messages found!
          </Text>
        </Flex>
      ) : (
        <SimpleGrid mt='20px' columns={{ base: '1', xl: '2' }} spacing='4'>
          {messages?.map((message, index) => (
            <Card flex='1' key={index}>
              <CardBody>
                <Flex justifyContent='space-between' alignItems='center'>
                  <Text
                    fontSize='20px'
                    fontWeight='600'
                    maxW='192px'
                    color='#4a5567'
                  >
                    {message.firstname} {message.lastname}
                  </Text>

                  <Flex>
                    <Image
                      src={userImage}
                      w='60px'
                      h='60px'
                      objectFit='cover'
                      borderRadius='50%'
                    />
                  </Flex>
                </Flex>

                <TableContainer>
                  <Table>
                    <Tbody>
                      <Tr>
                        <Th>Email</Th>

                        <Td
                          maxW='128px'
                          overflowX='scroll'
                          style={{ scrollbarWidth: 'none' }}
                        >
                          {message.email}
                        </Td>
                      </Tr>

                      <Tr>
                        <Th>Phone</Th>

                        <Td>{message.phone}</Td>
                      </Tr>

                      <Tr>
                        <Th>Message</Th>

                        <Td whiteSpace='pre-line'>{message.message}</Td>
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

export default Messages;

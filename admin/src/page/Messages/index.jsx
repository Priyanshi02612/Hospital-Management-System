import React from 'react';
import {
  Box,
  Card,
  CardBody,
  Flex,
  Image,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Tr,
} from '@chakra-ui/react';
import userImage from '../../assets/user_avatar.png';

const Messages = () => {
  return (
    <Box p={{ base: '20px 20px 44px', md: '56px' }} h='100%' overflow='auto'>
      <Text fontSize='36px' fontWeight='700' color='#205ca6'>
        Messages
      </Text>

      <Flex mt='20px' flexDir={{ base: 'column', xl: 'row' }} gap='12px'>
        <Card flex='1'>
          <CardBody>
            <Flex justifyContent='space-between' alignItems='center'>
              <Text
                fontSize='20px'
                fontWeight='600'
                maxW='192px'
                color='#4a5567'
              >
                firstname lastname
              </Text>

              <Flex>
                <Image
                  src={userImage}
                  w={{ base: '74px', md: '90px' }}
                  h={{ base: '74px', md: '90px' }}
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
                      example@gmail.com
                    </Td>
                  </Tr>

                  <Tr>
                    <Th>Phone</Th>

                    <Td>1234567890</Td>
                  </Tr>

                  <Tr>
                    <Th>Message</Th>

                    <Td whiteSpace='pre-line'>
                      hello worldfdgdgsnfkjnih injnlkjic inuiuilk oihnujdh7rueb
                      klncuisdh8iw;j njnuhsa kuhuilkantet etwetgeg werfdgfvd
                      sdfsg fedfvn jndjsbj jbnhui djasbdcus jbnjk xjsbxau
                      uhdikasdn kjnjkcbuscb jbxakbj
                    </Td>
                  </Tr>
                </Tbody>
              </Table>
            </TableContainer>
          </CardBody>
        </Card>
      </Flex>
    </Box>
  );
};

export default Messages;

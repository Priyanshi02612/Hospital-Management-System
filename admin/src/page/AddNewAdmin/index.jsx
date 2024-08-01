import React from 'react';
import { Card, CardBody, CardHeader, Flex } from '@chakra-ui/react';
import AdminInputForm from '../../components/AdminInputForm';

const AddNewAdmin = () => {
  return (
    <Flex
      p={{ base: '20px 20px 44px', md: '56px' }}
      h={{ base: `calc(${window.innerHeight}px - 84px)`, md: '100%' }}
      alignItems='center'
      justifyContent='center'
      overflow='auto'
    >
      <Card
        flex='1'
        boxShadow='lg'
        border='1px solid'
        borderColor='#cccccc'
        h={{ base: '100%', md: 'auto' }}
        overflow='auto'
        p='24px'
      >
        <CardHeader
          borderBottom='1px solid'
          borderBottomColor='#cccccc'
          fontSize='24px'
          fontWeight='700'
          color='#205ca6'
        >
          Add new admin
        </CardHeader>

        <CardBody>
          <AdminInputForm />
        </CardBody>
      </Card>
    </Flex>
  );
};

export default AddNewAdmin;

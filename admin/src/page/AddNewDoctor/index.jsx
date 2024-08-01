import React, { useState } from 'react';
import {
  Card,
  CardBody,
  CardHeader,
  Flex,
  Image,
  Input,
} from '@chakra-ui/react';
import uploadeImage from '../../assets/docHolder.jpg';
import DoctorInputForm from '../../components/DoctorInputFrom';

const AddNewDoctor = () => {
  const [imagePreview, setImagePreview] = useState('');

  const handleImagePreview = (e) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.readyState === 2) {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(e.target.files[0]);
  };

  return (
    <Flex
      p={{ base: '20px 20px 44px', md: '56px' }}
      h={{ base: `calc(${window.innerHeight}px - 84px)`, md: '100%' }}
      overflow='auto'
    >
      <Card
        flex='1'
        boxShadow='lg'
        border='1px solid'
        borderColor='#cccccc'
        h='100%'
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
          Add new doctor
        </CardHeader>

        <CardBody
          display='flex'
          gap='20px'
          flexDir={{ base: 'column', lg: 'row' }}
        >
          <Flex flexDir='column' gap='20px' alignItems='center'>
            <Image
              src={imagePreview ? imagePreview : uploadeImage}
              w={{ base: '200px', xl: '400px' }}
              h={{ base: '200px', xl: '400px' }}
            />

            <Input
              type='file'
              w='224px'
              border='0'
              cursor='pointer'
              onChange={(e) => handleImagePreview(e)}
            />
          </Flex>

          <DoctorInputForm />
        </CardBody>
      </Card>
    </Flex>
  );
};

export default AddNewDoctor;

import React, { useState } from 'react';
import {
  Card,
  CardBody,
  CardHeader,
  Flex,
  Image,
  Input,
  useToast,
} from '@chakra-ui/react';
import uploadImage from '../../assets/docHolder.jpg';
import DoctorInputForm from '../../components/DoctorInputFrom';
import { UserService } from '../../service/user.service';

const AddNewDoctor = () => {
  const [imagePreview, setImagePreview] = useState('');
  const [docAvtar, setDocAvtar] = useState();
  const [addingDoctor, setAddingDoctor] = useState(false);
  const toast = useToast();

  const [doctorData, setDoctorData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    gender: '',
    dob: '',
    nic: '',
    doctorDepartment: '',
  });

  const handleImagePreview = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.readyState === 2) {
        setImagePreview(reader.result);
        setDocAvtar(file);
      }
    };
  };

  const handleRegisterDoctor = async () => {
    try {
      setAddingDoctor(true);
      const formData = new FormData();

      const fields = [
        'firstname',
        'lastname',
        'email',
        'phone',
        'gender',
        'dob',
        'nic',
        'doctorDepartment',
      ];

      fields.forEach((field) => {
        formData.append(field, doctorData[field]);
      });

      if (docAvtar) {
        formData.append('docAvtar', docAvtar);
      }

      const response = await UserService.addNewDoctor(formData);

      setDoctorData({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        gender: '',
        dob: '',
        nic: '',
        doctorDepartment: '',
      });

      setImagePreview(null);

      toast({
        title: response.message,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setAddingDoctor(false);
    }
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
              src={imagePreview ? imagePreview : uploadImage}
              w={{ base: '200px', xl: '400px' }}
              h={{ base: '200px', xl: '400px' }}
              objectFit='cover'
            />

            <Input
              type='file'
              w='256px'
              id='docAvtar'
              name='docAvtar'
              border='0'
              cursor='pointer'
              onChange={(e) => handleImagePreview(e)}
            />
          </Flex>

          <DoctorInputForm
            doctorData={doctorData}
            setDoctorData={setDoctorData}
            handleRegisterDoctor={handleRegisterDoctor}
            addingDoctor={addingDoctor}
          />
        </CardBody>
      </Card>
    </Flex>
  );
};

export default AddNewDoctor;

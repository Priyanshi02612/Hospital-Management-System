import React, { useState } from 'react';
import {
  Card,
  CardBody,
  CardHeader,
  Flex,
  Image,
  Input,
  useToast,
  Box,
  Text,
  VStack,
  Icon,
} from '@chakra-ui/react';
import uploadImage from '../../assets/docHolder.jpg';
import DoctorInputForm from '../../components/DoctorInputFrom';
import { UserService } from '../../service/user.service';
import { FaCloudUploadAlt, FaUserMd } from 'react-icons/fa';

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
    fees: 500,
  });

  const handleImagePreview = (e) => {
    const file = e.target.files[0];
    if (!file) return;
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
        'fees'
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
        fees: 500,
      });

      setImagePreview(null);

      toast({
        title: response.message || 'Doctor registered successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } catch (error) {
      toast({
        title: error?.response?.data?.error || 'Registration failed',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setAddingDoctor(false);
    }
  };

  return (
    <Box p={{ base: '20px', md: '36px' }} minH="100vh">
      <Card
        borderRadius="24px"
        bg="white"
        border="1px solid"
        borderColor="darkSlate.200"
        boxShadow="0 10px 30px rgba(0, 0, 0, 0.05)"
        p={{ base: '16px', md: '28px' }}
      >
        <CardHeader p="0 0 24px 0" borderBottom="1px solid" borderColor="darkSlate.200">
          <Text fontSize="24px" fontWeight="800" color="darkSlate.900">
            Add New Specialist Doctor
          </Text>
          <Text fontSize="14px" color="darkSlate.500">
            Register a new physician profile into the hospital system
          </Text>
        </CardHeader>

        <CardBody pt="24px" px="0">
          <Flex direction={{ base: 'column', lg: 'row' }} gap="32px">
            <VStack spacing="16px" align="center" w={{ base: '100%', lg: '280px' }} flexShrink={0}>
              <Box
                position="relative"
                w="220px"
                h="260px"
                borderRadius="20px"
                overflow="hidden"
                border="2px dashed"
                borderColor="brand.300"
                bg="darkSlate.50"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Image
                  src={imagePreview || uploadImage}
                  w="100%"
                  h="100%"
                  objectFit="cover"
                />
              </Box>

              <Box position="relative" w="100%" textAlign="center">
                <Input
                  type="file"
                  id="docAvtar"
                  name="docAvtar"
                  accept="image/*"
                  onChange={handleImagePreview}
                  display="none"
                />
                <Box
                  as="label"
                  htmlFor="docAvtar"
                  display="inline-flex"
                  alignItems="center"
                  gap="8px"
                  px="20px"
                  py="10px"
                  bg="brand.50"
                  color="brand.600"
                  borderRadius="12px"
                  fontWeight="700"
                  fontSize="14px"
                  cursor="pointer"
                  border="1px solid"
                  borderColor="brand.200"
                  _hover={{ bg: 'brand.100' }}
                >
                  <Icon as={FaCloudUploadAlt} w="18px" h="18px" />
                  Upload Avatar
                </Box>
              </Box>
            </VStack>

            <DoctorInputForm
              doctorData={doctorData}
              setDoctorData={setDoctorData}
              handleRegisterDoctor={handleRegisterDoctor}
              addingDoctor={addingDoctor}
            />
          </Flex>
        </CardBody>
      </Card>
    </Box>
  );
};

export default AddNewDoctor;

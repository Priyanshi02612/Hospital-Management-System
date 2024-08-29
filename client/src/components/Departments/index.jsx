import { Box, Flex, Image, Text } from '@chakra-ui/react';
import React, { useContext } from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import pediaImage from '../../assets/departments/pedia.jpg';
import orthoImage from '../../assets/departments/ortho.jpg';
import cardioImage from '../../assets/departments/cardio.jpg';
import radioImage from '../../assets/departments/radio.jpg';
import oncoImage from '../../assets/departments/onco.jpg';
import neuroImage from '../../assets/departments/neuro.jpg';
import therapyImage from '../../assets/departments/therapy.jpg';
import dermaImage from '../../assets/departments/derma.jpg';
import entImage from '../../assets/departments/ent.jpg';
import { useNavigate } from 'react-router-dom';
import { DoctorContext } from '../../context/DoctorContext';

const departmentImages = [
  {
    name: 'Pediatrics',
    imageUrl: pediaImage,
  },
  {
    name: 'Orthopedics',
    imageUrl: orthoImage,
  },
  {
    name: 'Cardiology',
    imageUrl: cardioImage,
  },
  {
    name: 'Neurology',
    imageUrl: neuroImage,
  },
  {
    name: 'Oncology',
    imageUrl: oncoImage,
  },
  {
    name: 'Radiology',
    imageUrl: radioImage,
  },
  {
    name: 'Physical Therapy',
    imageUrl: therapyImage,
  },
  {
    name: 'Dermatology',
    imageUrl: dermaImage,
  },
  {
    name: 'ENT',
    imageUrl: entImage,
  },
];

const Departments = () => {
  const responsive = {
    extraLargeLaptop: {
      breakpoint: { max: 3000, min: 2000 },
      items: 7,
    },
    superLargeDesktop: {
      breakpoint: { max: 2000, min: 1440 },
      items: 5,
    },
    largeDesktop: {
      breakpoint: { max: 1440, min: 1024 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 1024, min: 768 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 768, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const { setDepartment } = useContext(DoctorContext);
  const navigate = useNavigate();

  const handleDepartmentClick = (departmentName) => {
    navigate('/doctors');
    setDepartment(departmentName.toLowerCase());
    localStorage.setItem('department', departmentName.toLowerCase());
    localStorage.removeItem('appointmentData');
    localStorage.removeItem('appointmentId');
  };

  return (
    <Box>
      <Text
        fontSize={{ base: '34px', md: '40px' }}
        fontWeight='900'
        color='#7f8d96'
        textAlign={{ base: 'center', md: 'left' }}
      >
        Departments
      </Text>

      <Carousel
        swipeable={false}
        draggable={false}
        responsive={responsive}
        transitionDuration={200}
        arrows={true}
        autoPlaySpeed={2000}
        containerClass='carousel-container'
      >
        {departmentImages.map((department, index) => (
          <Flex
            alignItems='center'
            justifyContent='center'
            key={index}
            gap='20px'
            position='relative'
            cursor='pointer'
            onClick={() => handleDepartmentClick(department.name)}
          >
            <Image
              src={department.imageUrl}
              w={{ base: '280px', lg: '250px', xl: '300px' }}
              h='250px'
              borderRadius='12px'
            />

            <Text
              position='absolute'
              bottom='12px'
              p='0px 20px'
              bg='#ffffff94'
              fontSize='28px'
              fontWeight='900'
              borderRadius='28px'
              boxShadow='xl'
            >
              {department.name}
            </Text>
          </Flex>
        ))}
      </Carousel>
    </Box>
  );
};

export default Departments;

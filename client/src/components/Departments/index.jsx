import { Box, Image, Text, VStack, Badge } from '@chakra-ui/react';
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
  { name: 'Pediatrics', imageUrl: pediaImage },
  { name: 'Orthopedics', imageUrl: orthoImage },
  { name: 'Cardiology', imageUrl: cardioImage },
  { name: 'Neurology', imageUrl: neuroImage },
  { name: 'Oncology', imageUrl: oncoImage },
  { name: 'Radiology', imageUrl: radioImage },
  { name: 'Physical Therapy', imageUrl: therapyImage },
  { name: 'Dermatology', imageUrl: dermaImage },
  { name: 'ENT', imageUrl: entImage },
];

const Departments = () => {
  const responsive = {
    extraLargeLaptop: { breakpoint: { max: 3000, min: 2000 }, items: 5 },
    superLargeDesktop: { breakpoint: { max: 2000, min: 1440 }, items: 4 },
    largeDesktop: { breakpoint: { max: 1440, min: 1024 }, items: 3 },
    desktop: { breakpoint: { max: 1024, min: 768 }, items: 2 },
    tablet: { breakpoint: { max: 768, min: 464 }, items: 2 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
  };

  const { setDepartment } = useContext(DoctorContext);
  const navigate = useNavigate();

  const handleDepartmentClick = (departmentName) => {
    setDepartment(departmentName.toLowerCase());
    navigate(`/doctors?department=${encodeURIComponent(departmentName.toLowerCase())}`);
  };

  return (
    <Box py="60px">
      <VStack spacing="3" align={{ base: 'center', md: 'flex-start' }} mb="40px">
        <Badge colorScheme="teal" px="14px" py="6px" borderRadius="full" textTransform="uppercase" letterSpacing="1px" fontSize="12px">
          Specialized Care
        </Badge>
        <Text fontSize={{ base: '28px', md: '36px' }} fontWeight="800" color="darkSlate.900" letterSpacing="-0.5px">
          Explore Our Medical Departments
        </Text>
        <Text fontSize="16px" color="darkSlate.600" maxW="600px" textAlign={{ base: 'center', md: 'left' }}>
          Discover our specialized centers of excellence equipped with advanced technology and expert medical teams.
        </Text>
      </VStack>

      <Box px="10px">
        <Carousel
          swipeable={true}
          draggable={true}
          responsive={responsive}
          transitionDuration={300}
          arrows={true}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={3500}
          containerClass="carousel-container"
        >
          {departmentImages.map((department, index) => (
            <Box
              key={index}
              px="12px"
              py="10px"
              onClick={() => handleDepartmentClick(department.name)}
              cursor="pointer"
              role="group"
            >
              <Box
                position="relative"
                h="280px"
                borderRadius="24px"
                overflow="hidden"
                boxShadow="0 10px 30px rgba(0, 0, 0, 0.08)"
                transition="all 0.3s ease"
                _groupHover={{
                  transform: 'translateY(-6px)',
                  boxShadow: '0 20px 40px rgba(13, 148, 136, 0.2)',
                }}
              >
                <Image
                  src={department.imageUrl}
                  w="100%"
                  h="100%"
                  objectFit="cover"
                  transition="transform 0.5s ease"
                  _groupHover={{ transform: 'scale(1.08)' }}
                />

                <Box
                  position="absolute"
                  top="0"
                  left="0"
                  right="0"
                  bottom="0"
                  bgGradient="linear(to-t, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.1) 60%, transparent 100%)"
                />

                <Box
                  position="absolute"
                  bottom="20px"
                  left="20px"
                  right="20px"
                >
                  <Text
                    fontSize="20px"
                    fontWeight="800"
                    color="white"
                    letterSpacing="-0.3px"
                    mb="4px"
                  >
                    {department.name}
                  </Text>
                  <Text fontSize="13px" fontWeight="600" color="brand.200">
                    View Doctors &rarr;
                  </Text>
                </Box>
              </Box>
            </Box>
          ))}
        </Carousel>
      </Box>
    </Box>
  );
};

export default Departments;

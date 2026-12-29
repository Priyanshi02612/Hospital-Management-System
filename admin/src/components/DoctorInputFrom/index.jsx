import React from 'react';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Select,
  SimpleGrid,
  VStack,
} from '@chakra-ui/react';

const departments = [
  'pediatrics',
  'orthopedics',
  'cardiology',
  'neurology',
  'oncology',
  'radiology',
  'physical therapy',
  'dermatology',
  'ent',
];

const DoctorInputForm = ({
  doctorData,
  setDoctorData,
  handleRegisterDoctor,
  addingDoctor,
}) => {
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleRegisterDoctor();
    }
  };

  return (
    <Box flex="1" w="100%">
      <VStack spacing="20px" align="stretch">
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              First Name
            </FormLabel>
            <Input
              type="text"
              placeholder="Dr. John"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.firstname}
              onChange={(e) =>
                setDoctorData({ ...doctorData, firstname: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Last Name
            </FormLabel>
            <Input
              type="text"
              placeholder="Smith"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.lastname}
              onChange={(e) =>
                setDoctorData({ ...doctorData, lastname: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Email Address
            </FormLabel>
            <Input
              type="email"
              placeholder="doctor@zeecare.com"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.email}
              onChange={(e) =>
                setDoctorData({ ...doctorData, email: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Phone Number
            </FormLabel>
            <Input
              type="text"
              placeholder="9876543210"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.phone}
              onChange={(e) =>
                setDoctorData({ ...doctorData, phone: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              NIC / License ID
            </FormLabel>
            <Input
              type="text"
              placeholder="Enter NIC number"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.nic}
              onChange={(e) =>
                setDoctorData({ ...doctorData, nic: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Date of Birth
            </FormLabel>
            <Input
              type="date"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.dob}
              onChange={(e) =>
                setDoctorData({ ...doctorData, dob: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Gender
            </FormLabel>
            <Select
              h="46px"
              borderRadius="12px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.gender}
              onChange={(e) =>
                setDoctorData({ ...doctorData, gender: e.target.value })
              }
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </Select>
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Consultation Fee (₹)
            </FormLabel>
            <Input
              type="number"
              placeholder="500"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.fees}
              onChange={(e) =>
                setDoctorData({ ...doctorData, fees: Number(e.target.value) || 0 })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Department
            </FormLabel>
            <Select
              h="46px"
              borderRadius="12px"
              borderColor="darkSlate.200"
              textTransform="capitalize"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={doctorData.doctorDepartment}
              onChange={(e) =>
                setDoctorData({ ...doctorData, doctorDepartment: e.target.value })
              }
            >
              <option value="">Select Department</option>
              {departments.map((dept, index) => (
                <option value={dept} key={index} style={{ textTransform: 'capitalize' }}>
                  {dept}
                </option>
              ))}
            </Select>
          </FormControl>
        </SimpleGrid>

        <Box pt="12px" textAlign={{ base: 'center', md: 'right' }}>
          <Button
            variant="gradientBrand"
            size="lg"
            h="48px"
            px="36px"
            borderRadius="12px"
            fontSize="15px"
            fontWeight="700"
            isLoading={addingDoctor}
            onClick={handleRegisterDoctor}
          >
            Register Doctor Profile
          </Button>
        </Box>
      </VStack>
    </Box>
  );
};

export default DoctorInputForm;

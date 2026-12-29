import React from 'react';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  SimpleGrid,
  VStack,
} from '@chakra-ui/react';

const AdminInputForm = ({
  adminData,
  setAdminData,
  handleRegisterAdmin,
  addingAdmin,
}) => {
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleRegisterAdmin();
    }
  };

  return (
    <Box w="100%">
      <VStack spacing="20px" align="stretch">
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              First Name
            </FormLabel>
            <Input
              type="text"
              placeholder="First Name"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={adminData.firstname}
              onChange={(e) =>
                setAdminData({ ...adminData, firstname: e.target.value })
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
              placeholder="Last Name"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={adminData.lastname}
              onChange={(e) =>
                setAdminData({ ...adminData, lastname: e.target.value })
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
              placeholder="admin@zeecare.com"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={adminData.email}
              onChange={(e) =>
                setAdminData({ ...adminData, email: e.target.value })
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
              value={adminData.phone}
              onChange={(e) =>
                setAdminData({ ...adminData, phone: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              NIC / Government ID
            </FormLabel>
            <Input
              type="text"
              placeholder="Enter NIC Number"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={adminData.nic}
              onChange={(e) =>
                setAdminData({ ...adminData, nic: e.target.value })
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
              value={adminData.dob}
              onChange={(e) =>
                setAdminData({ ...adminData, dob: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Gender
            </FormLabel>
            <Select
              h="46px"
              borderRadius="12px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={adminData.gender}
              onChange={(e) =>
                setAdminData({ ...adminData, gender: e.target.value })
              }
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </Select>
          </FormControl>

          <FormControl isRequired>
            <FormLabel fontSize="13px" fontWeight="700" color="darkSlate.700">
              Password
            </FormLabel>
            <Input
              type="password"
              placeholder="••••••••"
              borderRadius="12px"
              h="46px"
              borderColor="darkSlate.200"
              _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px #0d9488' }}
              value={adminData.password}
              onChange={(e) =>
                setAdminData({ ...adminData, password: e.target.value })
              }
              onKeyDown={handleKeyPress}
            />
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
            isLoading={addingAdmin}
            onClick={handleRegisterAdmin}
          >
            Create Admin Account
          </Button>
        </Box>
      </VStack>
    </Box>
  );
};

export default AdminInputForm;

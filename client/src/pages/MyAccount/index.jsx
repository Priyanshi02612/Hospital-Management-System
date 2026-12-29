import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Image,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Divider,
  Input,
  useToast,
  VStack,
  HStack,
  Icon,
} from '@chakra-ui/react';
import React, { useContext, useEffect, useRef, useState } from 'react';
import userAvatar from '../../assets/user_avatar.png';
import { AuthContext } from '../../context/AuthContext';
import { AppointmentService } from '../../services/appointment.service';
import { useNavigate } from 'react-router-dom';
import { Profile, Appointments, Password } from '../../components';
import { UserService } from '../../services/user.service';
import { FaUserEdit, FaSignOutAlt, FaUser, FaCalendarAlt, FaLock } from 'react-icons/fa';

const MyAccount = () => {
  const navigate = useNavigate();
  const { user, setUser, handleLogoutUser, userId } = useContext(AuthContext);
  const [appointments, setAppointments] = useState();
  const [fetchingAppointments, setFetchingAppointments] = useState(false);
  const { profilePic } = useContext(AuthContext);
  const fileInputRef = useRef();
  const [updatingAvtar, setUpdatingAvtar] = useState(false);
  const toast = useToast();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setFetchingAppointments(true);
        const response = await AppointmentService.getAppointments(userId);
        setAppointments(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setFetchingAppointments(false);
      }
    };

    if (userId) {
      fetchAppointments();
    }
  }, [userId]);

  const [selectedTab, setSelectedTab] = useState(
    parseInt(localStorage.getItem('currentTab')) || 0
  );

  useEffect(() => {
    localStorage.setItem('currentTab', selectedTab);
  }, [selectedTab]);

  const handleTabChange = (tabIndex) => {
    setSelectedTab(tabIndex);
  };

  const handleUpdatePicture = () => {
    fileInputRef.current.click();
    localStorage.removeItem('profilePic');
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append('file', file);

      setUpdatingAvtar(true);

      const response = await UserService.updateProfilePicture(userId, formData);

      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));

      toast({
        title: response.message || 'Profile picture updated',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } catch (error) {
      console.log(error);
      toast({
        title: error?.response?.data?.error || 'Update failed',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setUpdatingAvtar(false);
    }
  };

  return (
    <Flex
      my="40px"
      px={{ base: '20px', md: '40px', xl: '80px' }}
      gap="30px"
      direction={{ base: 'column', lg: 'row' }}
    >
      <Box w={{ base: '100%', lg: '320px' }} flexShrink={0}>
        <Card
          borderRadius="24px"
          boxShadow="0 10px 30px rgba(0,0,0,0.05)"
          border="1px solid"
          borderColor="darkSlate.200"
          bg="white"
          overflow="hidden"
        >
          <Box h="80px" bgGradient="linear(to-r, brand.500, accent.500)" />
          <CardBody pt="0" px="24px" pb="28px">
            <VStack spacing="16px" align="center" mt="-40px">
              <Box position="relative">
                <Image
                  src={profilePic || user?.avtar?.url || userAvatar}
                  w="100px"
                  h="100px"
                  borderRadius="full"
                  objectFit="cover"
                  border="4px solid white"
                  boxShadow="md"
                />
              </Box>

              <VStack spacing="2px" textAlign="center">
                <Text fontSize="20px" fontWeight="800" color="darkSlate.900">
                  {user?.firstname} {user?.lastname}
                </Text>
                <Text fontSize="13px" color="darkSlate.500">
                  {user?.email}
                </Text>
              </VStack>

              <Button
                w="100%"
                variant="outlineBrand"
                size="sm"
                borderRadius="12px"
                leftIcon={<FaUserEdit />}
                isLoading={updatingAvtar}
                onClick={handleUpdatePicture}
              >
                Change Avatar
              </Button>

              <Input
                type="file"
                ref={fileInputRef}
                hidden
                onChange={handleFileChange}
              />

              <Button
                w="100%"
                colorScheme="red"
                variant="ghost"
                size="sm"
                borderRadius="12px"
                leftIcon={<FaSignOutAlt />}
                onClick={() => {
                  handleLogoutUser();
                  navigate('/');
                }}
              >
                Sign Out
              </Button>
            </VStack>
          </CardBody>
        </Card>
      </Box>

      <Box flex="1" bg="white" p={{ base: '20px', md: '32px' }} borderRadius="24px" border="1px solid" borderColor="darkSlate.200" boxShadow="0 10px 30px rgba(0,0,0,0.05)">
        <Tabs
          variant="solid-rounded"
          colorScheme="teal"
          index={selectedTab}
          onChange={handleTabChange}
        >
          <TabList mb="24px" gap="12px" flexWrap="wrap">
            <Tab borderRadius="12px" fontWeight="700" fontSize="14px">
              <HStack spacing="8px">
                <Icon as={FaUser} />
                <Text>Personal Details</Text>
              </HStack>
            </Tab>
            <Tab borderRadius="12px" fontWeight="700" fontSize="14px">
              <HStack spacing="8px">
                <Icon as={FaCalendarAlt} />
                <Text>My Appointments</Text>
              </HStack>
            </Tab>
            <Tab borderRadius="12px" fontWeight="700" fontSize="14px">
              <HStack spacing="8px">
                <Icon as={FaLock} />
                <Text>Security</Text>
              </HStack>
            </Tab>
          </TabList>

          <Divider mb="24px" borderColor="darkSlate.200" />

          <TabPanels>
            <TabPanel p="0">
              <Profile />
            </TabPanel>

            <TabPanel p="0">
              <Appointments
                appointments={appointments}
                fetchingAppointments={fetchingAppointments}
              />
            </TabPanel>

            <TabPanel p="0">
              <Password />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Flex>
  );
};

export default MyAccount;

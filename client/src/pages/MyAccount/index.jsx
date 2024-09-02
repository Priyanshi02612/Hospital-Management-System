import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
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
} from '@chakra-ui/react';
import React, { useContext, useEffect, useRef, useState } from 'react';
import userAvatar from '../../assets/user_avatar.png';
import { AuthContext } from '../../context/AuthContext';
import { AppointmentService } from '../../services/appointment.service';
import { useNavigate } from 'react-router';
import { Profile, Appointments, Password } from '../../components';
import { UserService } from '../../services/user.service';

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

    fetchAppointments();
  }, []);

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
        title: response.message,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.log(error);
      toast({
        title: error.response.data.error,
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setUpdatingAvtar(false);
    }
  };

  return (
    <Flex
      my={{ base: '0px', xl: '40px' }}
      p={{ base: '40px', xl: '50px 100px' }}
      gap='20px'
      flexDir={{ base: 'column', md: 'row' }}
    >
      <Flex flexDir='column' alignItems='center' maxW='380px'>
        <Card boxShadow='lg' border='1px solid' borderColor='#cccccc'>
          <CardHeader
            borderBottom='1px solid'
            borderBottomColor='#cccccc'
            fontSize='24px'
            fontWeight='700'
          >
            Profile Picture
          </CardHeader>

          <CardBody
            display='flex'
            flexDir='column'
            gap='12px'
            alignItems='center'
          >
            <Image
              flex='1'
              src={profilePic || user?.avtar?.url || userAvatar}
              w='120px'
              borderRadius='50%'
            />

            <Text fontSize='20px' fontWeight='600'>
              Hello, {user?.firstname} {user?.lastname}!
            </Text>

            <Button
              mt='24px'
              w='fit-content'
              borderRadius='20px'
              border='none'
              fontWeight='bold'
              fontSize='20px'
              letterSpacing='2px'
              bg='#282828'
              color='white'
              _hover={{
                bg: 'black',
              }}
              isLoading={updatingAvtar}
              onClick={handleUpdatePicture}
            >
              Update Profile Picture
            </Button>

            <Input
              type='file'
              ref={fileInputRef}
              hidden
              onChange={handleFileChange}
            />

            <Button
              mt='24px'
              w='fit-content'
              borderRadius='20px'
              border='none'
              fontWeight='bold'
              fontSize='20px'
              letterSpacing='2px'
              bg='#282828'
              color='white'
              _hover={{
                bg: 'black',
              }}
              onClick={() => {
                handleLogoutUser();
                navigate('/');
              }}
            >
              Log out
            </Button>
          </CardBody>
        </Card>
      </Flex>

      <Box flex='1'>
        <Tabs
          variant='soft-rounded'
          colorScheme='blue'
          index={selectedTab}
          onChange={handleTabChange}
        >
          <TabList
            mb='20px'
            alignItems='center'
            justifyContent={{ base: 'center', lg: 'normal' }}
          >
            <Tab>Profile</Tab>
            <Tab>Appointments</Tab>
            <Tab>Password</Tab>
          </TabList>

          <Divider />

          <TabPanels>
            <TabPanel>
              <Profile />
            </TabPanel>

            <TabPanel>
              <Appointments
                appointments={appointments}
                fetchingAppointments={fetchingAppointments}
              />
            </TabPanel>
            <TabPanel>
              <Password />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Flex>
  );
};

export default MyAccount;

import React, { useContext, useRef, useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Flex,
  Input,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { LuUpload } from 'react-icons/lu';
import userAvatar from '../../assets/user_avatar.png';
import { AuthContext } from '../../context/AuthContext';
import { UserService } from '../../services/user.service';
import { Profile } from '../../components';
import { getErrorMessage } from '../../services/api';

const DashboardProfile = () => {
  const { user, userId, setUser, profilePic, setProfilePic } = useContext(AuthContext);
  const fileInputRef = useRef();
  const [uploading, setUploading] = useState(false);
  const toast = useToast();

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      const response = await UserService.updateProfilePicture(userId, formData);
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.removeItem('profilePic');
      setProfilePic('');
      toast({
        title: response.message || 'Profile photo updated.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (err) {
      toast({
        title: getErrorMessage(err, 'Failed to upload profile picture.'),
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <VStack spacing="20px" align="stretch">
      <Flex
        bg="#FFFFFF"
        border="1px solid #E2E8F0"
        borderRadius="12px"
        p="20px 24px"
        align="center"
        justify="space-between"
        flexWrap="wrap"
        gap="16px"
      >
        <Flex align="center" gap="16px">
          <Avatar
            size="lg"
            src={profilePic || user?.avtar?.url || userAvatar}
            name={`${user?.firstname || ''} ${user?.lastname || ''}`}
            border="2px solid #079BA5"
          />
          <Box>
            <Text fontSize="18px" fontWeight="800" color="#102B50">
              {user?.firstname} {user?.lastname}
            </Text>
            <Text fontSize="13px" color="#64748B">
              {user?.email}
            </Text>
          </Box>
        </Flex>

        <Box>
          <Input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleFileChange} />
          <Button
            variant="outlineBlue"
            size="sm"
            leftIcon={<LuUpload />}
            isLoading={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            Update Photo
          </Button>
        </Box>
      </Flex>

      <Profile />
    </VStack>
  );
};

export default DashboardProfile;

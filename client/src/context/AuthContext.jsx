import { useDisclosure } from '@chakra-ui/react';
import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(localStorage.getItem('userId') || null);

  const { onClose } = useDisclosure();

  const handleLogoutUser = () => {
    localStorage.clear();
    setUserId(null);
    onClose();
  };

  const [user, setUser] = useState(
    JSON.stringify(localStorage.getItem('user')) || null
  );

  const token = localStorage.getItem('token');

  const [profilePic, setProfilePic] = useState(
    localStorage.getItem('profilePic') || ''
  );

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (userId && token) {
        try {
          const response = await UserService.getUserDetails(userId);
          setUser(response.data);
          localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
          console.error('Failed to fetch user details', error);
        }
      }
    };

    fetchUserDetails();
  }, [userId, token]);

  return (
    <AuthContext.Provider
      value={{
        userId,
        setUserId,
        handleLogoutUser,
        user,
        setUser,
        token,
        profilePic,
        setProfilePic,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

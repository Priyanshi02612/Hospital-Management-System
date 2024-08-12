import { useDisclosure } from '@chakra-ui/react';
import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(localStorage.getItem('userId') || null);

  const { onClose } = useDisclosure();

  const handleLogoutUser = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    localStorage.removeItem('department');
    localStorage.removeItem('gender');
    localStorage.removeItem('appointmentData');
    localStorage.removeItem('appointmentId');
    setUserId(null);
    onClose();
  };

  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (userId && token) {
        try {
          const response = await UserService.getUserDetails(userId);
          setUser(response.data);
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
        token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

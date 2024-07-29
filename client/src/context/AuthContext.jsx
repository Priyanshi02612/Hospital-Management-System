import { useDisclosure } from '@chakra-ui/react';
import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(localStorage.getItem('userId') || null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const { onClose } = useDisclosure();

  const handleLogoutUser = () => {
    localStorage.removeItem('userId');
    setUserId(null);
    onClose();
  };

  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (userId && token) {
        try {
          const response = await UserService.getUserDetails(userId, token);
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
        isAuthenticated,
        setIsAuthenticated,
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

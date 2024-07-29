import { useDisclosure } from '@chakra-ui/react';
import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(localStorage.getItem('userId') || null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState();
  const token = localStorage.getItem('token');

  const { onClose } = useDisclosure();

  const handleLogoutUser = () => {
    localStorage.removeItem('userId');
    setUserId(null);
    onClose();
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      const response = await UserService.getUserDetails(userId, token);
      setUser(response.data);
    };

    fetchUserDetails();
  }, [user]);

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

import React, { createContext, useCallback, useEffect, useState } from 'react';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

export const AuthContext = createContext();

const parseStoredUser = () => {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(localStorage.getItem('userId') || null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(parseStoredUser);
  const [authLoading, setAuthLoading] = useState(Boolean(localStorage.getItem('token')));
  const [profilePic, setProfilePic] = useState(localStorage.getItem('profilePic') || '');

  const handleLogoutUser = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
    localStorage.removeItem('profilePic');
    localStorage.removeItem('appointmentData');
    localStorage.removeItem('appointmentId');
    setToken(null);
    setUserId(null);
    setUser(null);
    setProfilePic('');
  }, []);

  const setSession = useCallback((userData, authToken) => {
    if (authToken) {
      localStorage.setItem('token', authToken);
      setToken(authToken);
    }
    if (userData?._id) {
      localStorage.setItem('userId', userData._id);
      localStorage.setItem('user', JSON.stringify(userData));
      setUserId(userData._id);
      setUser(userData);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const activeToken = localStorage.getItem('token');
    const activeId = localStorage.getItem('userId');
    if (!activeToken) {
      setAuthLoading(false);
      return;
    }
    try {
      const response = await AuthService.getMe();
      if (response?.data) {
        setUser(response.data);
        setUserId(response.data._id);
        localStorage.setItem('user', JSON.stringify(response.data));
        localStorage.setItem('userId', response.data._id);
      }
    } catch {
      if (activeId) {
        try {
          const fallback = await UserService.getUserDetails(activeId);
          if (fallback?.data) {
            setUser(fallback.data);
            localStorage.setItem('user', JSON.stringify(fallback.data));
          }
        } catch {
          handleLogoutUser();
        }
      }
    } finally {
      setAuthLoading(false);
    }
  }, [handleLogoutUser]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  return (
    <AuthContext.Provider
      value={{
        userId,
        setUserId,
        token,
        setToken,
        user,
        setUser,
        authLoading,
        isAuthenticated: Boolean(token && userId),
        setSession,
        refreshUser,
        handleLogoutUser,
        profilePic,
        setProfilePic,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

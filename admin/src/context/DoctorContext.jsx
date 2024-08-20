import { useToast } from '@chakra-ui/react';
import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../service/user.service';

export const DoctorContext = createContext();

export const DoctorProvider = ({ children }) => {
  const [doctors, setDoctors] = useState([]);
  const [fetchingDoctors, setFetchingDoctors] = useState(false);
  const toast = useToast();

  useEffect(() => {
    const fetchAllDoctors = async () => {
      try {
        setFetchingDoctors(true);

        const response = await UserService.getAllDoctors();
        setDoctors(response.data);
      } catch (error) {
        toast({
          title: 'Error',
          status: 'error',
          duration: 2000,
          isClosable: true,
        });
      } finally {
        setTimeout(() => {
          setFetchingDoctors(false);
        }, [1000]);
      }
    };

    fetchAllDoctors();
  }, []);

  return (
    <DoctorContext.Provider
      value={{
        doctors,
        fetchingDoctors,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
};

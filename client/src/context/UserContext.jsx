import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [doctors, setDoctors] = useState([]);

  const fetchDoctors = async (department) => {
    try {
      const response = await UserService.getDoctorsByDepartment(department);
      setDoctors(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <UserContext.Provider
      value={{
        doctors,
        fetchDoctors,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;

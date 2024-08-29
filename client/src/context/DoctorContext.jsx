import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';

export const DoctorContext = createContext();

const DoctorProvider = ({ children }) => {
  const [doctors, setDoctors] = useState([]);
  const [department, setDepartment] = useState(
    localStorage.getItem('department') || ''
  );
  const [gender, setGender] = useState(localStorage.getItem('gender') || '');
  const [fetchingDoctors, setFetchingDoctors] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setFetchingDoctors(true);

        if (department === 'all' && gender === '') {
          const response = await UserService.getAllDoctors();
          setDoctors(response.data);
        } else {
          const response = await UserService.getDoctorsByDepartment(
            department,
            gender
          );
          setDoctors(response.data);
        }
      } catch (error) {
        setDoctors();
      } finally {
        setTimeout(() => {
          setFetchingDoctors(false);
        }, [500]);
      }
    };

    if (department || gender) {
      fetchDoctors();
    }
  }, [department, gender]);

  return (
    <DoctorContext.Provider
      value={{
        doctors,
        department,
        setDepartment,
        gender,
        setGender,
        fetchingDoctors,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
};

export default DoctorProvider;

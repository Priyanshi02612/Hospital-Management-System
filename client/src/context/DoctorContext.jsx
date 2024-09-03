import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';

export const DoctorContext = createContext();

const DoctorProvider = ({ children }) => {
  const [department, setDepartment] = useState(
    localStorage.getItem('department') || ''
  );
  const [gender, setGender] = useState(localStorage.getItem('gender') || '');

  const [allDoctors, setAllDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [fetchingDoctors, setFetchingDoctors] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setFetchingDoctors(true);

        const response = await UserService.getAllDoctors();
        setAllDoctors(response.data);

        setFilteredDoctors(response.data);
      } catch (error) {
        console.error('Error fetching doctors:', error);
        setAllDoctors([]);
        setFilteredDoctors([]);
      } finally {
        setFetchingDoctors(false);
      }
    };

    fetchDoctors();
  }, []);

  useEffect(() => {
    const filterDoctors = () => {
      let filtered = [...allDoctors];

      if (department && department !== 'all') {
        filtered = filtered.filter(
          (doctor) => doctor.doctorDepartment === department
        );
      }

      if (gender) {
        filtered = filtered.filter((doctor) => doctor.gender === gender);
      }

      setFilteredDoctors(filtered);
    };

    filterDoctors();
  }, [department, gender, allDoctors]);

  return (
    <DoctorContext.Provider
      value={{
        filteredDoctors,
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

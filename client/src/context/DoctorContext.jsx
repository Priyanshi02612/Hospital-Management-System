import React, { createContext, useEffect, useState } from 'react';
import { UserService } from '../services/user.service';

export const DoctorContext = createContext();

const DoctorProvider = ({ children }) => {
  const [department, setDepartment] = useState(
    localStorage.getItem('department') || ''
  );
  const [gender, setGender] = useState(localStorage.getItem('gender') || '');
  const [searchQuery, setSearchQuery] = useState('');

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

      if (searchQuery) {
        const lowercasedQuery = searchQuery.toLowerCase();
        filtered = filtered.filter((doctor) =>
          doctor.firstname.toLowerCase().includes(lowercasedQuery)
        );
      }

      setFilteredDoctors(filtered);
    };

    filterDoctors();
  }, [department, gender, allDoctors, searchQuery]);

  return (
    <DoctorContext.Provider
      value={{
        filteredDoctors,
        department,
        setDepartment,
        gender,
        setGender,
        fetchingDoctors,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
};

export default DoctorProvider;

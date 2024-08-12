import React, { useContext } from 'react';
import { Flex, FormControl, FormLabel, Select } from '@chakra-ui/react';
import { UserContext } from '../../context/UserContext';

const departments = [
  'pediatrics',
  'orthopedics',
  'cardiology',
  'neurology',
  'oncology',
  'radiology',
  'physical Therapy',
  'dermatology',
  'ent',
];

const SearchBar = () => {
  const { setDepartment, department, gender, setGender } =
    useContext(UserContext);

  return (
    <Flex
      p='20px'
      justifyContent='center'
      flexDir={{ base: 'column', md: 'row' }}
      gap='20px'
      bg='#3dacbe7a'
      borderRadius='8px'
    >
      <FormControl
        w={{ base: '100%', lg: 'fit-content' }}
        display='flex'
        alignItems='center'
        gap='12px'
      >
        <FormLabel
          m='0'
          fontSize={{ base: '16px', md: '20px' }}
          fontWeight='600'
        >
          Gender:
        </FormLabel>

        <Select
          w={{ base: '100%', lg: 'fit-content' }}
          justifySelf='end'
          borderWidth='0 0 2px 0'
          borderRadius='0'
          borderBottomColor='#3dacbe'
          _hover={{
            borderBottomColor: '#205ca6',
          }}
          _focusVisible={{
            borderBottomColor: '#205ca6',
            boxShadow: '1 0 0 1px #205ca6',
          }}
          defaultValue={gender}
          onChange={(e) => {
            setGender(e.target.value);
            localStorage.setItem('gender', e.target.value);
          }}
        >
          <option value=''>All</option>
          <option value='male'>Male</option>
          <option value='female'>Female</option>
        </Select>
      </FormControl>

      <FormControl
        w={{ base: '100%', lg: 'fit-content' }}
        display='flex'
        alignItems='center'
        gap='12px'
      >
        <FormLabel
          m='0'
          fontSize={{ base: '16px', md: '20px' }}
          fontWeight='600'
        >
          Specialization:
        </FormLabel>

        <Select
          w={{ base: '100%', lg: 'fit-content' }}
          justifySelf='end'
          borderWidth='0 0 2px 0'
          borderRadius='0'
          borderBottomColor='#3dacbe'
          _hover={{
            borderBottomColor: '#205ca6',
          }}
          _focusVisible={{
            borderBottomColor: '#205ca6',
            boxShadow: '1 0 0 1px #205ca6',
          }}
          defaultValue={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            localStorage.setItem('department', e.target.value);
          }}
        >
          <option value='' disabled>
            Departments
          </option>
          {departments.map((department, index) => (
            <option value={department} key={index}>
              {department}
            </option>
          ))}
        </Select>
      </FormControl>
    </Flex>
  );
};

export default SearchBar;

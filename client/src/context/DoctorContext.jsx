import { createContext, useCallback, useEffect, useRef, useState } from 'react';
import { UserService } from '../services/user.service';

export const DoctorContext = createContext();

const DoctorProvider = ({ children }) => {
  const [department, setDepartmentState] = useState('');
  const [specialization, setSpecializationState] = useState('');
  const [debouncedSpecialization, setDebouncedSpecialization] = useState('');
  const [gender, setGenderState] = useState('');
  const [availableOnly, setAvailableOnlyState] = useState('');
  const [minFee, setMinFeeState] = useState('');
  const [maxFee, setMaxFeeState] = useState('');
  const [sort, setSortState] = useState('experience_desc');
  const [searchQuery, setSearchQueryState] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(8);

  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 8, totalPages: 1 });
  const [fetchingDoctors, setFetchingDoctors] = useState(false);
  const [error, setError] = useState(null);

  const reqSeqRef = useRef(0);

  // Debounce search & specialization inputs without triggering extra page resets on mount
  useEffect(() => {
    if (searchQuery === debouncedSearch) return;
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, debouncedSearch]);

  useEffect(() => {
    if (specialization === debouncedSpecialization) return;
    const timer = setTimeout(() => {
      setDebouncedSpecialization(specialization);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [specialization, debouncedSpecialization]);

  const fetchDoctors = useCallback(async () => {
    const seq = ++reqSeqRef.current;
    try {
      setFetchingDoctors(true);
      setError(null);
      const params = {
        page,
        limit,
        sort,
      };
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
      if (department && department !== 'all') params.department = department;
      if (debouncedSpecialization && debouncedSpecialization !== 'all') {
        params.specialization = debouncedSpecialization.trim();
      }
      if (gender && gender !== 'all') params.gender = gender;
      if (availableOnly) params.available = availableOnly;
      if (minFee !== '') params.minFee = minFee;
      if (maxFee !== '') params.maxFee = maxFee;

      const response = await UserService.getAllDoctors(params);
      if (seq !== reqSeqRef.current) return;

      setFilteredDoctors(response.data || []);
      if (response.meta) {
        setMeta(response.meta);
      }
    } catch (err) {
      if (seq !== reqSeqRef.current) return;
      setError(err?.response?.data?.error || 'Unable to load doctors right now.');
      setFilteredDoctors([]);
    } finally {
      if (seq === reqSeqRef.current) {
        setFetchingDoctors(false);
      }
    }
  }, [
    page,
    limit,
    sort,
    debouncedSearch,
    department,
    debouncedSpecialization,
    gender,
    availableOnly,
    minFee,
    maxFee,
  ]);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  const setDepartment = useCallback((val) => {
    setDepartmentState(val === 'all' ? '' : val);
    setPage(1);
  }, []);

  const setSpecialization = useCallback((val) => {
    setSpecializationState(val === 'all' ? '' : val);
  }, []);

  const setGender = useCallback((val) => {
    setGenderState(val === 'all' ? '' : val);
    setPage(1);
  }, []);

  const setAvailableOnly = useCallback((val) => {
    setAvailableOnlyState(val);
    setPage(1);
  }, []);

  const setFeeRange = useCallback((min, max) => {
    setMinFeeState(min);
    setMaxFeeState(max);
    setPage(1);
  }, []);

  const setSort = useCallback((val) => {
    setSortState(val);
    setPage(1);
  }, []);

  const setSearchQuery = useCallback((val) => {
    setSearchQueryState(val);
  }, []);

  const resetFilters = useCallback(() => {
    setDepartmentState('');
    setSpecializationState('');
    setDebouncedSpecialization('');
    setGenderState('');
    setAvailableOnlyState('');
    setMinFeeState('');
    setMaxFeeState('');
    setSortState('experience_desc');
    setSearchQueryState('');
    setDebouncedSearch('');
    setPage(1);
    localStorage.removeItem('department');
    localStorage.removeItem('gender');
  }, []);

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      department ||
      specialization ||
      gender ||
      availableOnly ||
      minFee !== '' ||
      maxFee !== '' ||
      sort !== 'experience_desc'
  );

  return (
    <DoctorContext.Provider
      value={{
        filteredDoctors,
        meta,
        page,
        setPage,
        department,
        setDepartment,
        specialization,
        setSpecialization,
        gender,
        setGender,
        availableOnly,
        setAvailableOnly,
        minFee,
        setMinFee: (val) => {
          setMinFeeState(val);
          setPage(1);
        },
        maxFee,
        setMaxFee: (val) => {
          setMaxFeeState(val);
          setPage(1);
        },
        setFeeRange,
        sort,
        setSort,
        searchQuery,
        setSearchQuery,
        fetchingDoctors,
        error,
        refetchDoctors: fetchDoctors,
        resetFilters,
        hasActiveFilters,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
};

export default DoctorProvider;

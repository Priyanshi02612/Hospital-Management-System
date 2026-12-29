import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Select,
  SimpleGrid,
  Text,
  Textarea,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { LuCalendarCheck } from 'react-icons/lu';
import { UserService } from '../../services/user.service';
import { AppointmentContext } from '../../context/AppointmentContext';
import { AuthContext } from '../../context/AuthContext';
import { HospitalContext } from '../../context/HospitalContext';
import TimeSlotPicker from '../TimeSlotPicker';
import LoginModal from '../LoginModal';

const FALLBACK_DEPARTMENTS = [
  { slug: 'cardiology', name: 'Cardiology' },
  { slug: 'neurology', name: 'Neurology' },
  { slug: 'orthopedics', name: 'Orthopedics' },
  { slug: 'pediatrics', name: 'Pediatrics' },
  { slug: 'dermatology', name: 'Dermatology' },
  { slug: 'oncology', name: 'Oncology' },
  { slug: 'radiology', name: 'Radiology' },
  { slug: 'physical therapy', name: 'Physical Therapy' },
  { slug: 'ent', name: 'ENT' },
];

const getLocalTodayKey = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const AppointmentForm = ({ preselectedDoctorId = '', preselectedDepartment = '' }) => {
  const {
    handleBookAppointment,
    isLoginModalOpen,
    setIsLoginModalOpen,
    gettingAppointment,
    appointmentData,
    setAppointmentData,
    saveDraftForLogin,
  } = useContext(AppointmentContext);
  const { token, user } = useContext(AuthContext);
  const { departments, formatPrice } = useContext(HospitalContext);
  const navigate = useNavigate();
  const toast = useToast();

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [errors, setErrors] = useState({});
  const appliedPreselectRef = useRef('');

  const todayStr = useMemo(() => getLocalTodayKey(), []);

  // Load all active available doctors for dependent dropdowns
  useEffect(() => {
    let active = true;
    const loadDoctors = async () => {
      try {
        setLoadingDoctors(true);
        const res = await UserService.getAllDoctors();
        if (active) setDoctors(res.data || []);
      } catch {
        if (active) setDoctors([]);
      } finally {
        if (active) setLoadingDoctors(false);
      }
    };
    loadDoctors();
    return () => {
      active = false;
    };
  }, []);

  // Pre-fill authenticated user profile into empty fields
  useEffect(() => {
    if (user && user._id) {
      setAppointmentData((prev) => ({
        ...prev,
        firstname: prev.firstname || user.firstname || '',
        lastname: prev.lastname || user.lastname || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
        nic: prev.nic || user.nic || '',
        dob: prev.dob || (user.dob ? String(user.dob).split('T')[0] : ''),
        gender: prev.gender || user.gender || '',
        address: prev.address || user.address || '',
      }));
    }
  }, [user, setAppointmentData]);

  // Apply URL / Doctor profile preselection once per prop combination (after doctors load if doctorId is given)
  useEffect(() => {
    if (!preselectedDepartment && !preselectedDoctorId) return;
    const key = `${preselectedDepartment}|${preselectedDoctorId}|${doctors.length > 0 ? 'loaded' : 'loading'}`;
    if (appliedPreselectRef.current === key) return;

    const matchedDoc = preselectedDoctorId
      ? doctors.find((d) => d._id === preselectedDoctorId)
      : null;

    if (preselectedDoctorId && doctors.length === 0) return;

    appliedPreselectRef.current = key;
    setAppointmentData((prev) => ({
      ...prev,
      department: (
        matchedDoc?.doctorDepartment ||
        preselectedDepartment ||
        prev.department ||
        ''
      )
        .toLowerCase()
        .trim(),
      doctor: matchedDoc
        ? {
          id: matchedDoc._id,
          firstname: matchedDoc.firstname,
          lastname: matchedDoc.lastname,
        }
        : preselectedDepartment && prev.department?.toLowerCase() !== preselectedDepartment.toLowerCase()
          ? { id: '', firstname: '', lastname: '' }
          : prev.doctor,
      consultation: matchedDoc ? matchedDoc.fees || 500 : prev.consultation,
      appointmentTime: '',
    }));
  }, [preselectedDoctorId, preselectedDepartment, doctors, setAppointmentData]);

  const departmentOptions = useMemo(() => {
    const base = departments && departments.length > 0 ? departments : FALLBACK_DEPARTMENTS;
    const list = base.map((d) => ({
      slug: d.slug.toLowerCase().trim(),
      name: d.name,
    }));
    doctors.forEach((doc) => {
      const slug = (doc.doctorDepartment || '').toLowerCase().trim();
      if (slug && !list.some((d) => d.slug === slug)) {
        list.push({ slug, name: slug.charAt(0).toUpperCase() + slug.slice(1) });
      }
    });
    return list;
  }, [departments, doctors]);

  const doctorsInDepartment = useMemo(() => {
    if (!appointmentData.department) return [];
    const target = appointmentData.department.toLowerCase().trim();
    return doctors.filter(
      (doc) =>
        doc.isAvailable !== false &&
        (doc.doctorDepartment || '').toLowerCase().trim() === target
    );
  }, [doctors, appointmentData.department]);

  const clearFieldError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  const validate = () => {
    const nextErrors = {};
    if (!appointmentData.firstname?.trim()) nextErrors.firstname = 'First name is required';
    if (!appointmentData.lastname?.trim()) nextErrors.lastname = 'Last name is required';
    if (!appointmentData.email?.trim() || !/^\S+@\S+\.\S+$/.test(appointmentData.email.trim())) {
      nextErrors.email = 'Valid email is required';
    }
    const phoneDigits = String(appointmentData.phone || '').replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Valid phone number is required';
    }
    if (!appointmentData.nic?.trim()) nextErrors.nic = 'ID / NIC number is required';
    if (!appointmentData.dob) nextErrors.dob = 'Date of birth is required';
    if (!appointmentData.gender) nextErrors.gender = 'Gender is required';
    if (!appointmentData.department) nextErrors.department = 'Please select a department';
    if (!appointmentData.doctor?.id) nextErrors.doctor = 'Please select a doctor';
    if (!appointmentData.appointmentDate) nextErrors.appointmentDate = 'Please choose a date';
    if (!appointmentData.appointmentTime) nextErrors.appointmentTime = 'Please select an available time slot';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      saveDraftForLogin(appointmentData);
      setIsLoginModalOpen(true);
      return;
    }

    if (!validate()) {
      toast({
        title: 'Please complete all required appointment fields.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });
      return;
    }

    const result = await handleBookAppointment(appointmentData);
    if (result?.success && result.data) {
      navigate(`/dashboard/appointments/${result.data._id}`);
    }
  };

  const selectedDateKey = appointmentData.appointmentDate
    ? String(appointmentData.appointmentDate).split('T')[0]
    : '';

  return (
    <>
      <Box
        as="form"
        noValidate
        onSubmit={handleSubmit}
        bg="#FFFFFF"
        border="1px solid #E2E8F0"
        borderRadius="12px"
        p={{ base: '20px', md: '28px' }}
        boxShadow="0 4px 18px rgba(16, 43, 80, 0.05)"
      >
        <VStack spacing="18px" align="stretch">
          <Box borderBottom="1px solid #E2E8F0" pb="12px">
            <Text fontSize="18px" fontWeight="800" color="#102B50">
              Schedule Your Appointment
            </Text>
            <Text fontSize="13px" color="#64748B" mt="2px">
              Select a department and doctor to view real-time slot availability.
            </Text>
          </Box>

          {!token && (
            <Alert status="info" borderRadius="8px" fontSize="13px" bg="#EEF4FB" color="#174B87">
              <AlertIcon color="#174B87" />
              Please sign in to confirm your appointment booking. Your selections will be saved.
            </Alert>
          )}

          {/* Department & Doctor */}
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
            <FormControl isRequired isInvalid={Boolean(errors.department)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Department
              </FormLabel>
              <Select
                h="44px"
                placeholder="Select Department"
                value={appointmentData.department || ''}
                onChange={(e) => {
                  const dept = e.target.value;
                  clearFieldError('department');
                  clearFieldError('doctor');
                  clearFieldError('appointmentTime');
                  setAppointmentData((prev) => ({
                    ...prev,
                    department: dept,
                    doctor: { id: '', firstname: '', lastname: '' },
                    appointmentTime: '',
                    consultation: 0,
                  }));
                }}
              >
                {departmentOptions.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </Select>
              <FormErrorMessage>{errors.department}</FormErrorMessage>
            </FormControl>

            <FormControl isRequired isInvalid={Boolean(errors.doctor)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Doctor
              </FormLabel>
              <Select
                h="44px"
                placeholder={
                  loadingDoctors
                    ? 'Loading doctors...'
                    : !appointmentData.department
                      ? 'Select department first'
                      : doctorsInDepartment.length === 0
                        ? 'No available doctors in this department'
                        : 'Select Doctor'
                }
                isDisabled={!appointmentData.department || loadingDoctors || doctorsInDepartment.length === 0}
                value={appointmentData.doctor?.id || ''}
                onChange={(e) => {
                  const selectedDoc = doctorsInDepartment.find((d) => d._id === e.target.value);
                  clearFieldError('doctor');
                  clearFieldError('appointmentTime');
                  setAppointmentData((prev) => ({
                    ...prev,
                    doctor: selectedDoc
                      ? {
                        id: selectedDoc._id,
                        firstname: selectedDoc.firstname,
                        lastname: selectedDoc.lastname,
                      }
                      : { id: '', firstname: '', lastname: '' },
                    consultation: selectedDoc?.fees || 500,
                    appointmentTime: '',
                  }));
                }}
              >
                {doctorsInDepartment.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    Dr. {doc.firstname} {doc.lastname} ({formatPrice(doc.fees || 500)})
                  </option>
                ))}
              </Select>
              <FormErrorMessage>{errors.doctor}</FormErrorMessage>
            </FormControl>
          </SimpleGrid>

          {/* Date & Consultation Fee */}
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
            <FormControl isRequired isInvalid={Boolean(errors.appointmentDate)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Appointment Date
              </FormLabel>
              <Input
                type="date"
                h="44px"
                min={todayStr}
                value={selectedDateKey}
                onChange={(e) => {
                  clearFieldError('appointmentDate');
                  clearFieldError('appointmentTime');
                  setAppointmentData((prev) => ({
                    ...prev,
                    appointmentDate: e.target.value,
                    appointmentTime: '',
                  }));
                }}
              />
              <FormErrorMessage>{errors.appointmentDate}</FormErrorMessage>
            </FormControl>

            <FormControl>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Consultation Fee
              </FormLabel>
              <Box
                h="44px"
                px="14px"
                display="flex"
                alignItems="center"
                bg="#F5F8FC"
                border="1px solid #E2E8F0"
                borderRadius="8px"
                fontSize="14px"
                fontWeight="700"
                color="#174B87"
              >
                {appointmentData.doctor?.id
                  ? `${formatPrice(appointmentData.consultation || 500)} (Consultation)`
                  : 'Select a doctor to view fee'}
              </Box>
            </FormControl>
          </SimpleGrid>

          <FormControl isRequired isInvalid={Boolean(errors.appointmentTime)}>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Available Time Slots
            </FormLabel>
            <TimeSlotPicker
              doctorId={appointmentData.doctor?.id}
              date={selectedDateKey}
              selectedSlot={appointmentData.appointmentTime}
              onSelectSlot={(slot) => {
                clearFieldError('appointmentTime');
                setAppointmentData((prev) => ({ ...prev, appointmentTime: slot }));
              }}
            />
            <FormErrorMessage>{errors.appointmentTime}</FormErrorMessage>
          </FormControl>

          <Divider borderColor="#E2E8F0" />

          {/* Patient Details */}
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
            <FormControl isRequired isInvalid={Boolean(errors.firstname)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                First Name
              </FormLabel>
              <Input
                h="44px"
                placeholder="John"
                value={appointmentData.firstname || ''}
                onChange={(e) => {
                  clearFieldError('firstname');
                  setAppointmentData((prev) => ({ ...prev, firstname: e.target.value }));
                }}
              />
              <FormErrorMessage>{errors.firstname}</FormErrorMessage>
            </FormControl>

            <FormControl isRequired isInvalid={Boolean(errors.lastname)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Last Name
              </FormLabel>
              <Input
                h="44px"
                placeholder="Doe"
                value={appointmentData.lastname || ''}
                onChange={(e) => {
                  clearFieldError('lastname');
                  setAppointmentData((prev) => ({ ...prev, lastname: e.target.value }));
                }}
              />
              <FormErrorMessage>{errors.lastname}</FormErrorMessage>
            </FormControl>
          </SimpleGrid>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing="16px">
            <FormControl isRequired isInvalid={Boolean(errors.email)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Email Address
              </FormLabel>
              <Input
                type="email"
                h="44px"
                placeholder="patient@example.com"
                value={appointmentData.email || ''}
                onChange={(e) => {
                  clearFieldError('email');
                  setAppointmentData((prev) => ({ ...prev, email: e.target.value }));
                }}
              />
              <FormErrorMessage>{errors.email}</FormErrorMessage>
            </FormControl>

            <FormControl isRequired isInvalid={Boolean(errors.phone)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Phone Number
              </FormLabel>
              <Input
                h="44px"
                placeholder="+91 9876543210"
                value={appointmentData.phone || ''}
                onChange={(e) => {
                  clearFieldError('phone');
                  setAppointmentData((prev) => ({ ...prev, phone: e.target.value }));
                }}
              />
              <FormErrorMessage>{errors.phone}</FormErrorMessage>
            </FormControl>
          </SimpleGrid>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing="16px">
            <FormControl isRequired isInvalid={Boolean(errors.nic)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Government ID / NIC
              </FormLabel>
              <Input
                h="44px"
                placeholder="ID Number"
                value={appointmentData.nic || ''}
                onChange={(e) => {
                  clearFieldError('nic');
                  setAppointmentData((prev) => ({ ...prev, nic: e.target.value }));
                }}
              />
              <FormErrorMessage>{errors.nic}</FormErrorMessage>
            </FormControl>

            <FormControl isRequired isInvalid={Boolean(errors.dob)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Date of Birth
              </FormLabel>
              <Input
                type="date"
                h="44px"
                max={todayStr}
                value={appointmentData.dob ? String(appointmentData.dob).split('T')[0] : ''}
                onChange={(e) => {
                  clearFieldError('dob');
                  setAppointmentData((prev) => ({ ...prev, dob: e.target.value }));
                }}
              />
              <FormErrorMessage>{errors.dob}</FormErrorMessage>
            </FormControl>

            <FormControl isRequired isInvalid={Boolean(errors.gender)}>
              <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
                Gender
              </FormLabel>
              <Select
                h="44px"
                placeholder="Select Gender"
                value={appointmentData.gender || ''}
                onChange={(e) => {
                  clearFieldError('gender');
                  setAppointmentData((prev) => ({ ...prev, gender: e.target.value }));
                }}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </Select>
              <FormErrorMessage>{errors.gender}</FormErrorMessage>
            </FormControl>
          </SimpleGrid>

          <FormControl>
            <FormLabel fontSize="13px" fontWeight="700" color="#172B3D">
              Reason for Visit / Symptoms
            </FormLabel>
            <Textarea
              rows={3}
              placeholder="Briefly describe your symptoms, concerns, or reason for consultation..."
              value={appointmentData.reason || ''}
              onChange={(e) =>
                setAppointmentData((prev) => ({ ...prev, reason: e.target.value }))
              }
            />
          </FormControl>

          <Checkbox
            colorScheme="teal"
            isChecked={Boolean(appointmentData.hasVisited)}
            onChange={(e) =>
              setAppointmentData((prev) => ({ ...prev, hasVisited: e.target.checked }))
            }
          >
            <Text fontSize="13px" fontWeight="600" color="#172B3D">
              I have visited ZeeCare Medical Center previously
            </Text>
          </Checkbox>

          <Button
            type="submit"
            variant="primaryBlue"
            size="lg"
            h="48px"
            leftIcon={<LuCalendarCheck />}
            isLoading={gettingAppointment}
            loadingText="Booking Appointment..."
          >
            Book Appointment
          </Button>
        </VStack>
      </Box>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  );
};

export default AppointmentForm;

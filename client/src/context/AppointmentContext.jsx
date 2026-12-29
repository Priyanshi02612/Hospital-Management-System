import { createContext, useCallback, useContext, useState } from 'react';
import { useToast } from '@chakra-ui/react';
import { AppointmentService } from '../services/appointment.service';
import { AuthContext } from './AuthContext';
import { getErrorMessage } from '../services/api';

export const AppointmentContext = createContext();

export const INITIAL_APPOINTMENT = {
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  gender: '',
  dob: '',
  nic: '',
  appointmentDate: '',
  appointmentTime: '',
  department: '',
  doctor: {
    firstname: '',
    lastname: '',
    id: '',
  },
  hasVisited: false,
  address: '',
  reason: '',
  consultation: 0,
};

const loadDraftOrInitial = () => {
  try {
    const raw = sessionStorage.getItem('appointmentDraft');
    if (raw) {
      return { ...INITIAL_APPOINTMENT, ...JSON.parse(raw) };
    }
  } catch {
    // Ignore corrupt session storage
  }
  return INITIAL_APPOINTMENT;
};

const AppointmentProvider = ({ children }) => {
  const [appointmentData, setAppointmentData] = useState(loadDraftOrInitial);
  const { user, userId } = useContext(AuthContext);
  const [gettingAppointment, setGettingAppointment] = useState(false);
  const [appointmentId, setAppointmentId] = useState(localStorage.getItem('appointmentId') || '');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const toast = useToast();

  const saveDraftForLogin = useCallback((draft) => {
    try {
      sessionStorage.setItem('appointmentDraft', JSON.stringify(draft || appointmentData));
    } catch {
      // Ignore storage quota errors
    }
  }, [appointmentData]);

  const resetAppointmentDraft = useCallback(() => {
    setAppointmentData(INITIAL_APPOINTMENT);
    sessionStorage.removeItem('appointmentDraft');
  }, []);

  const handleBookAppointment = async (overrideData = null) => {
    const payload = overrideData || appointmentData;
    try {
      setGettingAppointment(true);
      const response = await AppointmentService.postAppointment(payload, user?._id || userId);

      // Keep receipt/checkout reference separate from the form draft
      localStorage.setItem('appointmentData', JSON.stringify(response.data));
      setAppointmentId(response.data._id);
      localStorage.setItem('appointmentId', response.data._id);

      // Clear draft so subsequent bookings start fresh
      sessionStorage.removeItem('appointmentDraft');
      setAppointmentData(INITIAL_APPOINTMENT);

      toast({
        title: response.message || 'Appointment booked successfully!',
        status: 'success',
        duration: 3000,
        isClosable: true,
        position: 'top-right',
      });

      return { success: true, data: response.data };
    } catch (error) {
      const msg = getErrorMessage(error, 'Failed to book appointment.');
      toast({
        title: msg,
        status: 'error',
        duration: 3500,
        isClosable: true,
        position: 'top-right',
      });
      return { success: false, error: msg };
    } finally {
      setGettingAppointment(false);
    }
  };

  return (
    <AppointmentContext.Provider
      value={{
        handleBookAppointment,
        isLoginModalOpen,
        setIsLoginModalOpen,
        appointmentData,
        setAppointmentData,
        gettingAppointment,
        setGettingAppointment,
        appointmentId,
        setAppointmentId,
        saveDraftForLogin,
        resetAppointmentDraft,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

export default AppointmentProvider;

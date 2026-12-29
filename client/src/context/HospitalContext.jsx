import React, { createContext, useCallback, useEffect, useState } from 'react';
import { ContentService } from '../services/content.service';

export const HospitalContext = createContext();

const FALLBACK_SETTINGS = {
  hospitalName: 'ZeeCare Medical Center',
  shortName: 'ZeeCare',
  tagline: 'Trusted Healthcare for Your Family',
  phone: '+91 261 234 5678',
  emergencyPhone: '+91 98765 43210',
  email: 'info@zeecare.com',
  careersEmail: 'careers@zeecare.com',
  address: 'Ring Road, Athwa Gate, Surat, Gujarat 395001, India',
  directionsUrl: 'https://maps.google.com/?q=Surat+Gujarat+India',
  workingHours: {
    weekdays: 'Mon - Fri: 09:00 AM - 08:00 PM',
    saturday: 'Saturday: 09:00 AM - 05:00 PM',
    sunday: 'Sunday: 24/7 Emergency Services Only',
  },
  emergency24x7: true,
  currency: 'INR',
  currencySymbol: '₹',
  serviceFee: 100,
  socialLinks: {
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
  },
};

export const HospitalProvider = ({ children }) => {
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [departments, setDepartments] = useState([]);
  const [loadingSettings, setLoadingSettings] = useState(true);

  const loadHospitalData = useCallback(async () => {
    try {
      setLoadingSettings(true);
      const [settingsRes, deptRes] = await Promise.allSettled([
        ContentService.getSettings(),
        ContentService.getDepartments(),
      ]);

      if (settingsRes.status === 'fulfilled' && settingsRes.value?.data) {
        setSettings((prev) => ({ ...prev, ...settingsRes.value.data }));
      }
      if (deptRes.status === 'fulfilled' && Array.isArray(deptRes.value?.data)) {
        setDepartments(deptRes.value.data);
      }
    } finally {
      setLoadingSettings(false);
    }
  }, []);

  useEffect(() => {
    loadHospitalData();
  }, [loadHospitalData]);

  const currencySymbol = settings?.currencySymbol || '₹';

  const formatPrice = useCallback(
    (amount) => {
      const numeric = Number(amount || 0);
      return `${currencySymbol}${numeric.toLocaleString('en-IN')}`;
    },
    [currencySymbol]
  );

  return (
    <HospitalContext.Provider
      value={{
        settings,
        departments,
        loadingSettings,
        currencySymbol,
        formatPrice,
        reloadHospitalData: loadHospitalData,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
};

export default HospitalProvider;

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Flex, Spinner } from '@chakra-ui/react';
import AuthProvider from './context/AuthContext';
import HospitalProvider from './context/HospitalContext';
import DoctorProvider from './context/DoctorContext';
import AppointmentProvider from './context/AppointmentContext';
import { AppLayout, ProtectedRoute } from './components';

const Home = lazy(() => import('./pages/Home'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ServicesListing = lazy(() => import('./pages/Services'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const DepartmentsListing = lazy(() => import('./pages/Departments'));
const DepartmentDetails = lazy(() => import('./pages/DepartmentDetails'));
const FeaturedDoctors = lazy(() => import('./pages/FeaturedDoctors'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const Appointment = lazy(() => import('./pages/Appointment'));
const HealthPackages = lazy(() => import('./pages/Packages'));
const HealthPackageDetails = lazy(() => import('./pages/PackageDetails'));
const BlogListing = lazy(() => import('./pages/Blog'));
const BlogDetails = lazy(() => import('./pages/BlogDetails'));
const ContactUs = lazy(() => import('./pages/Contact'));
const FAQPage = lazy(() => import('./pages/FAQ'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsPage = lazy(() => import('./pages/Terms'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const BookingSuccessPage = lazy(() => import('./pages/BookingSuccessPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

const DashboardLayout = lazy(() => import('./pages/Dashboard/DashboardLayout'));
const DashboardOverview = lazy(() => import('./pages/Dashboard/Overview'));
const MyAppointments = lazy(() => import('./pages/Dashboard/MyAppointments'));
const AppointmentDetails = lazy(() => import('./pages/Dashboard/AppointmentDetails'));
const MyPackages = lazy(() => import('./pages/Dashboard/MyPackages'));
const MedicalRecords = lazy(() => import('./pages/Dashboard/MedicalRecords'));
const Notifications = lazy(() => import('./pages/Dashboard/Notifications'));
const DashboardProfile = lazy(() => import('./pages/Dashboard/DashboardProfile'));
const DashboardSettings = lazy(() => import('./pages/Dashboard/DashboardSettings'));

const PageLoader = () => (
  <Flex minH="60vh" align="center" justify="center">
    <Spinner size="xl" color="#174B87" thickness="4px" />
  </Flex>
);

const App = () => {
  return (
    <AuthProvider>
      <HospitalProvider>
        <DoctorProvider>
          <AppointmentProvider>
            <BrowserRouter>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route element={<AppLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/services" element={<ServicesListing />} />
                    <Route path="/services/:slug" element={<ServiceDetails />} />
                    <Route path="/departments" element={<DepartmentsListing />} />
                    <Route path="/departments/:slug" element={<DepartmentDetails />} />
                    <Route path="/doctors" element={<FeaturedDoctors />} />
                    <Route path="/doctor/:id" element={<BookingPage />} />
                    <Route path="/appointment" element={<Appointment />} />
                    <Route path="/packages" element={<HealthPackages />} />
                    <Route path="/packages/:slug" element={<HealthPackageDetails />} />
                    <Route path="/blog" element={<BlogListing />} />
                    <Route path="/blog/:slug" element={<BlogDetails />} />
                    <Route path="/contact" element={<ContactUs />} />
                    <Route path="/faq" element={<FAQPage />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/booking" element={<BookingSuccessPage />} />

                    <Route
                      path="/dashboard"
                      element={
                        <ProtectedRoute>
                          <DashboardLayout />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<DashboardOverview />} />
                      <Route path="appointments" element={<MyAppointments />} />
                      <Route path="appointments/:id" element={<AppointmentDetails />} />
                      <Route path="packages" element={<MyPackages />} />
                      <Route path="records" element={<MedicalRecords />} />
                      <Route path="notifications" element={<Notifications />} />
                      <Route path="profile" element={<DashboardProfile />} />
                      <Route path="settings" element={<DashboardSettings />} />
                    </Route>

                    <Route path="/my-account" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>

                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </AppointmentProvider>
        </DoctorProvider>
      </HospitalProvider>
    </AuthProvider>
  );
};

export default App;

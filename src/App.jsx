import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import LandingPage from './pages/LandingPage';
import BrowsePage from './pages/BrowsePage';
import BookingPage from './pages/BookingPage';
import MyBookingsPage from './pages/MyBookingsPage';
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorBookings from './pages/DoctorBookings';
import AvailabilityPage from './pages/AvailabilityPage';
import ProfilePage from './pages/ProfilePage';

function ProtectedRoute({ children, requiredRole }) {
  const { user, role } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && role !== requiredRole) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  const { user, role } = useApp();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={user && role === 'doctor' ? <Navigate to="/pro/dashboard" /> : <LandingPage />} />
        <Route path="/login" element={user ? <Navigate to={role === 'doctor' ? '/pro/dashboard' : '/'} /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to={role === 'doctor' ? '/pro/dashboard' : '/'} /> : <RegisterPage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/book/:doctorId" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
        <Route path="/my-bookings" element={<ProtectedRoute><MyBookingsPage /></ProtectedRoute>} />
        <Route path="/pro/dashboard" element={<ProtectedRoute requiredRole="doctor"><DoctorDashboard /></ProtectedRoute>} />
        <Route path="/pro/bookings" element={<ProtectedRoute requiredRole="doctor"><DoctorBookings /></ProtectedRoute>} />
        <Route path="/pro/availability" element={<ProtectedRoute requiredRole="doctor"><AvailabilityPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: 'rgba(10,25,50,0.95)',
              color: '#f0f9ff',
              border: '1px solid rgba(14,165,233,0.3)',
              borderRadius: 12,
              backdropFilter: 'blur(20px)',
              fontSize: '0.875rem',
              boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
            },
            success: { iconTheme: { primary: '#4ade80', secondary: 'transparent' } },
            error: { iconTheme: { primary: '#f87171', secondary: 'transparent' } },
          }}
        />
      </BrowserRouter>
    </AppProvider>
  );
}

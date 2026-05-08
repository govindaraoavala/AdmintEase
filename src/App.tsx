import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import DashboardLayout from './components/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import CreateCampaign from './pages/CreateCampaign';
import AdmissionForm from './pages/AdmissionForm';
import AppointmentBooking from './pages/AppointmentBooking';
import WhatsAppPreview from './pages/WhatsAppPreview';
import Payments from './pages/Payments';
import StubPage from './pages/StubPage';

// Listens for the 'auth:logout' event dispatched by the axios interceptor and
// navigates via React Router so app state is not lost by a hard location change.
function AuthLogoutListener() {
  const navigate = useNavigate();
  useEffect(() => {
    const handler = () => navigate('/login', { replace: true });
    window.addEventListener('auth:logout', handler);
    return () => window.removeEventListener('auth:logout', handler);
  }, [navigate]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <AuthLogoutListener />
      <Routes>
        {/* Public / Standalone routes */}
        <Route path="/"       element={<Navigate to="/login" replace />} />
        <Route path="/login"  element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admission-form" element={<AdmissionForm />} />
        <Route path="/book-appointment" element={<AppointmentBooking />} />
        <Route path="/whatsapp-preview" element={<WhatsAppPreview />} />

        {/* Dashboard layout routes — protected: redirect to /login if no token */}
        <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard"  element={<Dashboard />} />
          <Route path="/leads"      element={<Leads />} />
          <Route path="/campaigns"  element={<CreateCampaign />} />
          <Route path="/payments"   element={<Payments />} />
          <Route path="/forms"      element={
            <StubPage
              title="Digital Forms"
              icon="📝"
              desc="Create and manage custom admission forms. Link them to WhatsApp campaigns for instant parent access."
              linkTo="/admission-form"
              linkLabel="Preview Admission Form →"
            />
          } />
          <Route path="/appointments" element={
            <StubPage
              title="Appointments"
              icon="📅"
              desc="Manage school visit appointments. Parents can self-book via WhatsApp or the admission form."
              linkTo="/book-appointment"
              linkLabel="Preview Booking Page →"
            />
          } />
          <Route path="/settings" element={
            <StubPage
              title="Settings"
              icon="⚙️"
              desc="Configure school profile, notification preferences, plan details, and integrations."
            />
          } />
        </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

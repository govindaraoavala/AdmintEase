import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import CreateCampaign from './pages/CreateCampaign';
import AdmissionForm from './pages/AdmissionForm';
import AppointmentBooking from './pages/AppointmentBooking';
import WhatsAppPreview from './pages/WhatsAppPreview';
import Payments from './pages/Payments';
import StubPage from './pages/StubPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public / Standalone routes */}
        <Route path="/"      element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admission-form" element={<AdmissionForm />} />
        <Route path="/book-appointment" element={<AppointmentBooking />} />
        <Route path="/whatsapp-preview" element={<WhatsAppPreview />} />

        {/* Dashboard layout routes */}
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

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

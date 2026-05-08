import { Navigate, Outlet } from 'react-router-dom';
import { api } from '../services/api';

export default function ProtectedRoute() {
  if (!api.getAuthToken()) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

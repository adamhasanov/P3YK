import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function RequireFarmer() {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) return <Navigate to="/register" replace />;
  if (role === 'ministry') return <Navigate to="/ministry/dashboard" replace />;
  if (role !== 'farmer') return <Navigate to="/dashboard" replace />;

  return <Outlet />;
}

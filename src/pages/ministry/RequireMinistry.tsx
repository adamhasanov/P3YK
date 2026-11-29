import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function RequireMinistry() {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) return <Navigate to="/register" replace />;
  if (role !== 'ministry') return <Navigate to={role === 'farmer' ? '/' : '/dashboard'} replace />;

  return <Outlet />;
}

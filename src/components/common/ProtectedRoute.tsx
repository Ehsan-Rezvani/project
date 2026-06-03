import { Navigate } from 'react-router-dom';
import { useAuthStore, ROLE_DASHBOARDS } from '@/store';
import type { UserRole } from '@/types/types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={ROLE_DASHBOARDS[user.role]} replace />;
  }

  return <>{children}</>;
}

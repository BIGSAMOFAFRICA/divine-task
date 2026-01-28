import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { type ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { currentUser } = useAuth();
  
  return currentUser ? <>{children}</> : <Navigate to="/" replace />;
}
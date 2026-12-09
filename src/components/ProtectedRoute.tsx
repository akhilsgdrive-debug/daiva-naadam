import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children,admin=false }: { children:ReactNode; admin?:boolean }) {
  const { user,loading,isAdmin }=useAuth();
  if(loading) return <div className="page-shell"><div className="skeleton h-72"/></div>;
  if(!user) return <Navigate to="/auth" replace/>;
  if(admin&&!isAdmin) return <Navigate to="/profile" replace/>;
  return <>{children}</>;
}

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const ProtectedRoute = ({ children, requireProfile = false, adminOnly = false }) => {
  const { user, loading } = useAuth();
  const selectedProfile = JSON.parse(localStorage.getItem('selectedProfile') || 'null');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!usera) {
    return <Navigate to="/login" />;
  }

  if (requireProfile && !selectedProfile) {
    return <Navigate to="/profiles" />;
  }

  return children;
};

export default ProtectedRoute;
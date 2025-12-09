import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Route wrapper that only allows admin users to access its children
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <p className="text-lg text-black-60">Checking admin access...</p>
      </div>
    );
  }

  const isAdmin = user && (user.is_admin === 1 || user.is_admin === '1');

  if (!isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
};

export default AdminRoute;



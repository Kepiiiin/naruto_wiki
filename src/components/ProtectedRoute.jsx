// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    // Jika tidak ada user (belum login), tendang ke halaman login
    return <Navigate to="/login" replace />;
  }

  // Jika ada user, perbolehkan masuk
  return children;
};

export default ProtectedRoute;
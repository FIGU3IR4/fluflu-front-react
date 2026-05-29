// Caminho: src/router/RoleRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function RoleRoute({ children, allowedRole }) {
  const { role } = useAuth();
  return role === allowedRole ? children : <Navigate to="/" replace />;
}
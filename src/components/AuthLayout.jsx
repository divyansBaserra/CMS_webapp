import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

export default function Protected({ children, authentication = true }) {
  const authStatus = useSelector((state) => state.auth.status);
  const location = useLocation();

  if (authentication && authStatus !== authentication) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!authentication && authStatus !== authentication) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

/**
 * Idiomatic, declarative React Router authorization boundary.
 * Renders instantaneously without artificial loader state flicker or page flashing.
 */
export default function Protected({ children, authentication = true }) {
  const authStatus = useSelector((state) => state.auth.status);
  const location = useLocation();

  if (authentication && authStatus !== authentication) {
    // Unauthenticated user trying to access protected route -> redirect to /login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!authentication && authStatus !== authentication) {
    // Authenticated user trying to access guest-only route (like /login or /signup) -> redirect to /
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

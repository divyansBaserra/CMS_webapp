/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import conf from '../conf/conf';
import { useDispatch } from 'react-redux';
import { login, logout } from '../store/authSlice';

const BackendStatusContext = createContext(null);

export const RESTORE_CONSOLE_URL = `https://fra.cloud.appwrite.io/console/project-${conf.appwriteProjectId}`;

export function BackendStatusProvider({ children }) {
  const [status, setStatus] = useState('checking'); // 'checking' | 'paused' | 'operational' | 'offline'
  const [errorMessage, setErrorMessage] = useState('');
  const [isDemoMode, setIsDemoMode] = useState(() => {
    return (
      localStorage.getItem('demo_mode') === 'true' ||
      localStorage.getItem('lumina_demo_mode') === 'true'
    );
  });
  const dispatch = useDispatch();

  const checkHealth = useCallback(async () => {
    try {
      const response = await fetch(`${conf.appwriteUrl}/health`, {
        method: 'GET',
        headers: {
          'X-Appwrite-Project': conf.appwriteProjectId,
        },
      });

      const data = await response.json().catch(() => ({}));

      if (response.status === 403 && data?.type === 'project_paused') {
        setStatus('paused');
        setErrorMessage(data?.message || 'Project is paused due to inactivity.');
        return 'paused';
      }

      if (response.ok) {
        setStatus('operational');
        setErrorMessage('');
        return 'operational';
      }

      // Other Appwrite responses
      if (data?.type === 'project_paused' || (data?.message && data.message.toLowerCase().includes('paused'))) {
        setStatus('paused');
        setErrorMessage(data.message);
        return 'paused';
      }

      setStatus('operational');
      return 'operational';
    } catch (err) {
      console.warn('BackendStatus :: checkHealth error', err);
      // If network failed or unreachable
      setStatus('offline');
      setErrorMessage(err?.message || 'Network connection error');
      return 'offline';
    }
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  const enterDemoMode = () => {
    setIsDemoMode(true);
    localStorage.setItem('demo_mode', 'true');
    dispatch(
      login({
        userData: {
          $id: 'demo-architect',
          name: 'Demo Lead Architect',
          email: 'architect@editorial.io',
          role: 'admin',
          isDemo: true,
        },
      })
    );
  };

  const exitDemoMode = () => {
    setIsDemoMode(false);
    localStorage.removeItem('demo_mode');
    localStorage.removeItem('lumina_demo_mode');
    dispatch(logout());
  };

  const value = {
    status,
    isPaused: status === 'paused',
    isOperational: status === 'operational',
    isOffline: status === 'offline',
    isChecking: status === 'checking',
    errorMessage,
    restoreUrl: RESTORE_CONSOLE_URL,
    isDemoMode,
    enterDemoMode,
    exitDemoMode,
    refreshHealth: checkHealth,
  };

  return (
    <BackendStatusContext.Provider value={value}>
      {children}
    </BackendStatusContext.Provider>
  );
}

export function useBackendStatus() {
  const context = useContext(BackendStatusContext);
  if (!context) {
    throw new Error('useBackendStatus must be used within a BackendStatusProvider');
  }
  return context;
}

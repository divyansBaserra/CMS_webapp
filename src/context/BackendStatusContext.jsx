/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import conf from '../conf/conf';
import { useDispatch } from 'react-redux';
import { login, logout } from '../store/authSlice';

const BackendStatusContext = createContext(null);

export const RESTORE_CONSOLE_URL = `https://fra.cloud.appwrite.io/console/project-${conf.appwriteProjectId}`;

export const DEMO_USER = {
  $id: 'demo-user',
  name: 'Guest User',
  email: 'guest@example.com',
  role: 'editor',
  isDemo: true,
};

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
  const healthRequestRef = useRef(null);

  const checkHealth = useCallback(async () => {
    if (!conf.isConfigured) {
      setStatus('offline');
      setErrorMessage('Appwrite environment variables are not configured.');
      return 'offline';
    }

    if (healthRequestRef.current) {
      return healthRequestRef.current;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const request = (async () => {
      try {
        const response = await fetch(`${conf.appwriteUrl}/health`, {
          method: 'GET',
          signal: controller.signal,
          headers: {
            'X-Appwrite-Project': conf.appwriteProjectId,
          },
        });

        const data = await response.json().catch(() => ({}));

        if (
          response.status === 403 ||
          data?.type === 'project_paused' ||
          data?.type === 'general_resource_blocked' ||
          (data?.message && data.message.toLowerCase().includes('paused'))
        ) {
          setStatus('paused');
          setErrorMessage(data?.message || 'Appwrite project is paused or blocked.');
          return 'paused';
        }

        if (response.ok) {
          setStatus('operational');
          setErrorMessage('');
          return 'operational';
        }

        setStatus('operational');
        return 'operational';
      } catch (err) {
        console.warn('BackendStatus :: checkHealth error', err);
        setStatus('offline');
        setErrorMessage(
          err?.name === 'AbortError'
            ? 'Health check timed out.'
            : err?.message || 'Network connection error'
        );
        return 'offline';
      } finally {
        clearTimeout(timeoutId);
        healthRequestRef.current = null;
      }
    })();

    healthRequestRef.current = request;
    return request;
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  const enterDemoMode = () => {
    setIsDemoMode(true);
    localStorage.setItem('demo_mode', 'true');
    dispatch(login({ userData: DEMO_USER }));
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

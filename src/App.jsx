import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation, Outlet, ScrollRestoration } from 'react-router-dom';
import './App.css';
import authService, { AUTH_EVENTS } from './appwrite/auth';
import { login, logout } from './store/authSlice';
import { Footer, Header, LoadingScreen } from './components';
import { BackendStatusProvider } from './context/BackendStatusContext';
import { ToastProvider, useToast } from './context/ToastContext';
import Logo from './components/Logo';

function AppContent() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const authStatus = useSelector((state) => state.auth.status);

  // Scroll to absolute top on any route transition
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  // 1. Initial Session Hydration & Theme Initialization
  useEffect(() => {
    // Check initial dark mode from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Check if user was in demo mode
    const isDemoMode =
      localStorage.getItem('demo_mode') === 'true' ||
      localStorage.getItem('lumina_demo_mode') === 'true';

    if (isDemoMode) {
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
      setLoading(false);
      return;
    }

    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }));
        } else {
          dispatch(logout());
        }
      })
      .catch((error) => {
        console.warn('Auth initialization check:', error);
        dispatch(logout());
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  // 2. Global Session Expiry & Auto-Logout Listener
  useEffect(() => {
    const handleSessionExpired = (event) => {
      const reason =
        event?.detail?.reason || 'Your authentication session has expired. Please sign in again.';
      
      dispatch(logout());
      localStorage.removeItem('demo_mode');
      localStorage.removeItem('lumina_demo_mode');

      toast.warning(reason, 'Session Expired');
      navigate('/login');
    };

    window.addEventListener(AUTH_EVENTS.SESSION_EXPIRED, handleSessionExpired);
    return () => {
      window.removeEventListener(AUTH_EVENTS.SESSION_EXPIRED, handleSessionExpired);
    };
  }, [dispatch, toast, navigate]);

  // 3. Window Visibility & Focus Revalidation (Detects sleep/wake & cross-device session termination)
  useEffect(() => {
    let lastChecked = Date.now();

    const handleRevalidation = () => {
      // Only revalidate if user is authenticated and at least 45 seconds have elapsed
      if (
        authStatus &&
        document.visibilityState === 'visible' &&
        Date.now() - lastChecked > 45000
      ) {
        lastChecked = Date.now();
        authService.validateActiveSession();
      }
    };

    document.addEventListener('visibilitychange', handleRevalidation);
    window.addEventListener('focus', handleRevalidation);

    return () => {
      document.removeEventListener('visibilitychange', handleRevalidation);
      window.removeEventListener('focus', handleRevalidation);
    };
  }, [authStatus]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7] antialiased selection:bg-[#0066cc]/20 selection:text-[#0066cc] dark:selection:bg-[#2997ff]/30 dark:selection:text-white transition-colors duration-200">
      <ScrollRestoration />
      <Header />
      <main className="flex-1 w-full flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BackendStatusProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </BackendStatusProvider>
  );
}

export default App;

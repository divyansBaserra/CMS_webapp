import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login as authLogin } from '../store/authSlice';
import { Button, Input, Logo } from './index';
import { useDispatch } from 'react-redux';
import authService from '../appwrite/auth';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../schemas/formSchemas';
import { useBackendStatus } from '../context/BackendStatusContext';
import { useToast } from '../context/ToastContext';
import { formatRequestError } from '../utils/requestGuard';
import conf from '../conf/conf';

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const submittingRef = useRef(false);
  const { enterDemoMode } = useBackendStatus();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
  });

  const login = async (data) => {
    if (submittingRef.current) return;
    if (!conf.isConfigured) {
      const msg = 'Appwrite is not configured in .env. Please add your project keys or continue as Guest.';
      setServerError(msg);
      toast.error(msg, 'Backend Not Configured');
      return;
    }
    submittingRef.current = true;
    setServerError('');
    setLoading(true);
    try {
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) {
          dispatch(authLogin({ userData }));
        }
        toast.success('Signed in successfully. Welcome back.', 'Authentication Confirmed');
        navigate('/');
      }
    } catch (err) {
      const msg = formatRequestError(err, 'Failed to sign in. Please verify your email and password.');
      setServerError(msg);
      toast.error(msg, 'Authentication Failed');
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  const handleDemoClick = () => {
    enterDemoMode();
    toast.info('Entered Guest Demo Mode with local sample publications.', 'Demo Workspace');
    navigate('/all-posts');
  };

  return (
    <div className="flex items-start justify-center w-full pt-24 pb-20 sm:pt-28 sm:pb-24 px-4 flex-1">
      <div className="w-full max-w-md bg-white dark:bg-[#161618] rounded-[22px] p-8 sm:p-10 border border-black/[0.08] dark:border-white/[0.12] shadow-none text-center transition-colors">
        {/* Brand Logo Header */}
        <div className="mb-5 flex justify-center">
          <Logo size="md" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.02em]">
          Sign in to your account
        </h2>
        <p className="mt-2 text-[15px] text-[#6e6e73] dark:text-[#a1a1a6] font-normal tracking-[-0.012em]">
          Don&apos;t have an account?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-[#0066cc] dark:text-[#2997ff] hover:underline transition-colors"
          >
            Create an account
          </Link>
        </p>

        {serverError && (
          <p className="mt-4 text-xs sm:text-[13px] text-[#ff3b30] dark:text-[#ff453a] font-normal tracking-[-0.01em]">
            {serverError}
          </p>
        )}

        <form onSubmit={handleSubmit(login)} noValidate className="mt-6 text-left space-y-4">
          <Input
            label="Email address"
            placeholder="you@domain.com"
            type="email"
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />

          <div className="pt-2">
            <Button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 text-center text-[15px] font-semibold"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] text-center">
          <button
            type="button"
            onClick={handleDemoClick}
            className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#0066cc] dark:hover:text-[#2997ff] transition-colors cursor-pointer"
          >
            Want to test without credentials?{' '}
            <span className="font-semibold underline">Continue as Guest</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;

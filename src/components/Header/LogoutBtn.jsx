import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import authService from '../../appwrite/auth';
import { logout } from '../../store/authSlice';

function LogoutBtn({ className = '' }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.warn("Server logout error (clearing local session anyway):", error);
    } finally {
      localStorage.removeItem('demo_mode');
      localStorage.removeItem('lumina_demo_mode');
      dispatch(logout());
      navigate('/login');
    }
  };

  return (
    <button
      type="button"
      onClick={logoutHandler}
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-normal whitespace-nowrap shrink-0 text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-red-600 dark:hover:text-red-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.12] transition-all cursor-pointer active:scale-[0.97] ${className}`}
    >
      <svg
        className="w-3.5 h-3.5 stroke-current stroke-[2] fill-none"
        viewBox="0 0 24 24"
      >
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
      <span>Logout</span>
    </button>
  );
}

export default LogoutBtn;

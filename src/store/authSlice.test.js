import { describe, it, expect } from 'vitest';
import authReducer, { login, logout } from './authSlice';

describe('authSlice', () => {
  it('sets authenticated state on login with nested userData or direct payload', () => {
    const initial = { status: false, userData: null };
    const user = { $id: 'user-1', name: 'Alex' };

    const nextFromNested = authReducer(initial, login({ userData: user }));
    expect(nextFromNested).toEqual({ status: true, userData: user });

    const nextFromDirect = authReducer(initial, login(user));
    expect(nextFromDirect).toEqual({ status: true, userData: user });
  });

  it('clears status and userData on logout', () => {
    const active = { status: true, userData: { $id: 'user-1', name: 'Alex' } };
    expect(authReducer(active, logout())).toEqual({ status: false, userData: null });
  });
});

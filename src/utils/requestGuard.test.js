import { describe, it, expect } from 'vitest';
import { isRateLimitError, isBackendBlockedError, formatRequestError } from './requestGuard';

describe('requestGuard', () => {
  it('detects HTTP 429 and rate-limit error shapes', () => {
    expect(isRateLimitError({ code: 429 })).toBe(true);
    expect(isRateLimitError({ status: 429 })).toBe(true);
    expect(isRateLimitError({ type: 'general_rate_limit_exceeded' })).toBe(true);
    expect(isRateLimitError({ message: 'Too many requests from client' })).toBe(true);
    expect(isRateLimitError({ code: 401, message: 'Unauthorized' })).toBe(false);
    expect(isRateLimitError(null)).toBe(false);
  });

  it('detects paused or blocked Appwrite project errors', () => {
    expect(isBackendBlockedError({ type: 'general_resource_blocked', code: 403 })).toBe(true);
    expect(isBackendBlockedError({ type: 'project_paused', code: 403 })).toBe(true);
    expect(isBackendBlockedError({ code: 401, message: 'Invalid credentials' })).toBe(false);
  });

  it('formats 429 and blocked errors cleanly and falls back safely for generic errors', () => {
    expect(formatRequestError({ code: 429, message: 'Raw trace' }, 'Fallback')).toBe(
      'Too many requests. Please wait a moment and try again.'
    );
    expect(formatRequestError({ type: 'general_resource_blocked', code: 403 }, 'Fallback')).toBe(
      'Backend project is paused or blocked in Appwrite Console. Restore it or use Guest mode.'
    );
    expect(formatRequestError({ message: 'Invalid credentials' }, 'Fallback')).toBe(
      'Invalid credentials'
    );
    expect(formatRequestError({}, 'Fallback')).toBe('Fallback');
  });
});

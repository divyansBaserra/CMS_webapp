export function isRateLimitError(error) {
  if (!error) return false;
  const code = error?.code || error?.status;
  const type = String(error?.type || '').toLowerCase();
  const msg = String(error?.message || '').toLowerCase();

  return (
    code === 429 ||
    type.includes('rate_limit') ||
    msg.includes('rate limit') ||
    msg.includes('too many requests')
  );
}

export function isBackendBlockedError(error) {
  if (!error) return false;
  const code = error?.code || error?.status;
  const type = String(error?.type || '').toLowerCase();
  const msg = String(error?.message || '').toLowerCase();

  return (
    type === 'project_paused' ||
    type === 'general_resource_blocked' ||
    (code === 403 && msg.includes('blocked'))
  );
}

export function formatRequestError(error, fallbackMessage) {
  if (isRateLimitError(error)) {
    return 'Too many requests. Please wait a moment and try again.';
  }
  if (isBackendBlockedError(error)) {
    return 'Backend project is paused or blocked in Appwrite Console. Restore it or use Guest mode.';
  }
  return error?.message || fallbackMessage;
}

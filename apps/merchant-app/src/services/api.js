// API client. Base URL from env; contract: backend docs/contracts/.
// VITE_API_BASE_URL may be the host (http://localhost:5000) or include /api.
const RAW_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
export const API_BASE_URL = RAW_BASE.replace(/\/api\/?$/, '');

const ACCESS_KEY = 'atrio_access_token';
const REFRESH_KEY = 'atrio_refresh_token';
const USER_KEY = 'atrio_user';

export function storeTokens({ accessToken, refreshToken, user } = {}) {
  if (accessToken) localStorage.setItem(ACCESS_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function getAccessToken() { return localStorage.getItem(ACCESS_KEY); }
export function getRefreshToken() { return localStorage.getItem(REFRESH_KEY); }
export function getStoredUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
}
export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}

const NO_REFRESH = [
  '/api/auth/login', '/api/auth/register', '/api/auth/refresh',
  '/api/auth/logout', '/api/auth/google/exchange',
  '/api/auth/resend-verification', '/api/auth/forgot-password',
  '/api/auth/reset-password', '/api/auth/verify-email',
];

export const NETWORK_ERROR_MESSAGE =
  'We cannot reach Atrio right now. Check your connection and try again.';

async function rawFetch(path, options = {}) {
  const token = getAccessToken();
  let res;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      credentials: 'include',
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });
  } catch {
    const error = new Error(NETWORK_ERROR_MESSAGE);
    error.code = 'NETWORK_ERROR';
    throw error;
  }
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

function toError(res, data) {
  const err = new Error(
    data.error?.message || data.message ||
    (typeof data.error === 'string' ? data.error : null) ||
    `Request failed (${res.status})`
  );
  err.status = res.status;
  err.code = data.error?.code || data.code;
  err.data = data;
  return err;
}

let refreshInFlight = null;

async function rotate(presented) {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error('No refresh token');
  // Another tab renewed the session while this one waited: nothing to do.
  if (refreshToken !== presented) return {};
  const { res, data } = await rawFetch('/api/auth/refresh', {
    method: 'POST', body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) {
    // 409 means another request is renewing this session right now.
    if (res.status !== 409 && getRefreshToken() === refreshToken) clearTokens();
    throw toError(res, data);
  }
  storeTokens(data);
  return data;
}

// Rotating refresh: replace stored tokens. Single-flight within a tab, and a
// browser lock across tabs, because the presented refresh token is single-use.
export function refreshAccessToken() {
  if (!refreshInFlight) {
    const presented = getRefreshToken();
    const run = () => rotate(presented);
    refreshInFlight = (navigator.locks
      ? navigator.locks.request('atrio-refresh', run)
      : run()
    ).finally(() => { refreshInFlight = null; });
  }
  return refreshInFlight;
}

export async function apiFetch(path, options = {}) {
  let { res, data } = await rawFetch(path, options);
  // Access token expired: refresh exactly once, then retry the request once.
  if (res.status === 401 && getRefreshToken() &&
      !NO_REFRESH.some((p) => path.startsWith(p))) {
    try {
      await refreshAccessToken();
      ({ res, data } = await rawFetch(path, options));
    } catch { /* fall through with the original 401 */ }
  }
  if (!res.ok) throw toError(res, data);
  return data;
}

// POST /api/auth/logout revokes the session family; always clear locally.
export async function logout() {
  try {
    await rawFetch('/api/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken: getRefreshToken() || undefined }),
    });
  } catch { /* local sign-out must not be blocked by network failure */ }
  clearTokens();
}

export function listSessions() { return apiFetch('/api/auth/sessions'); }
export function revokeSession(id) {
  return apiFetch(`/api/auth/sessions/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
export function resendVerification(email) {
  return apiFetch('/api/auth/resend-verification', {
    method: 'POST', body: JSON.stringify({ email }),
  });
}
export function exchangeGoogleCode(code) {
  return apiFetch('/api/auth/google/exchange', {
    method: 'POST', body: JSON.stringify({ code }),
  });
}

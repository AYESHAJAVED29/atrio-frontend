// API client. Base URL from env; contract: backend docs/contracts/.
// VITE_API_BASE_URL may be the host (http://localhost:5000) or include /api.
const RAW_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
export const API_BASE_URL = RAW_BASE.replace(/\/api\/?$/, '');

export function storeTokens({ accessToken, refreshToken } = {}) {
  if (accessToken) localStorage.setItem('atrio_access_token', accessToken);
  if (refreshToken) localStorage.setItem('atrio_refresh_token', refreshToken);
}
export function getAccessToken() {
  return localStorage.getItem('atrio_access_token');
}

export async function apiFetch(path, options = {}) {
  const token = getAccessToken();
  const res = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(
      data.message ||
        data.error?.message ||
        data.error ||
        `Request failed (${res.status})`
    );
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

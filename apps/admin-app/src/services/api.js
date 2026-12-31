// API client. Base URL from env; contract: backend docs/contracts/auth.md.
// VITE_API_BASE_URL may be the host (http://localhost:5000) or include /api.
const RAW_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
export const API_BASE_URL = RAW_BASE.replace(/\/api\/?$/, '');

// Admin session keys are separate from the merchant app session keys.
const ACCESS_KEY = 'atrio_admin_access_token';
const REFRESH_KEY = 'atrio_admin_refresh_token';
const USER_KEY = 'atrio_admin_user';
const ENROLMENT_KEY = 'atrio_admin_enrolment_token';
const PENDING_KEY = 'atrio_admin_pending_login';

export function storeAdminSession({ accessToken, refreshToken, user } = {}) {
  if (accessToken) localStorage.setItem(ACCESS_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  sessionStorage.removeItem(PENDING_KEY);
  sessionStorage.removeItem(ENROLMENT_KEY);
  sessionStorage.removeItem('atrio_admin_enrolment_kind');
}
export function getAdminAccessToken() {
  return localStorage.getItem(ACCESS_KEY);
}
export function getAdminUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}
export function clearAdminSession() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  sessionStorage.removeItem(ENROLMENT_KEY);
  sessionStorage.removeItem('atrio_admin_enrolment_kind');
}
// First-time 2FA enrolment token (10 min, single purpose) — session only.
export function storeEnrolmentToken(token) {
  if (token) sessionStorage.setItem(ENROLMENT_KEY, token);
}
export function getEnrolmentToken() {
  return sessionStorage.getItem(ENROLMENT_KEY);
}
// Email/password held only in sessionStorage between password and code steps,
// because POST /api/admin/auth/login needs them again with totpCode/recoveryCode.
export function storePendingLogin(email, password) {
  sessionStorage.setItem(PENDING_KEY, JSON.stringify({ email, password }));
}
export function getPendingLogin() {
  try {
    return JSON.parse(sessionStorage.getItem(PENDING_KEY));
  } catch {
    return null;
  }
}

export async function apiFetch(path, options = {}) {
  const token = options.token ?? getAdminAccessToken();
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
      data.error?.message || data.message || `Request failed (${res.status})`
    );
    err.status = res.status;
    err.code = data.error?.code;
    err.retryAfterSeconds =
      data.error?.retryAfterSeconds ??
      (Number(res.headers.get('Retry-After')) || undefined);
    err.data = data;
    throw err;
  }
  return data;
}

// POST /api/admin/auth/login { email, password, totpCode?, recoveryCode? }
export function adminLogin(body) {
  return apiFetch('/api/admin/auth/login', {
    method: 'POST',
    token: null,
    body: JSON.stringify(body),
  });
}

// --- S1-52: first-time 2FA setup + support invitation ---
// Enrolment kind decides endpoints: super_admin uses /api/admin/auth/2fa/*
// (verify returns session + recoveryCodes); platform_support uses
// /api/auth/support/2fa/* (verify { code }, no session, no recovery codes).
const ENROLMENT_KIND_KEY = 'atrio_admin_enrolment_kind';
export function storeEnrolment(token, kind) {
  storeEnrolmentToken(token);
  if (kind) sessionStorage.setItem(ENROLMENT_KIND_KEY, kind);
}
export function getEnrolmentKind() {
  return sessionStorage.getItem(ENROLMENT_KIND_KEY) || 'admin';
}
export function clearEnrolment() {
  sessionStorage.removeItem(ENROLMENT_KEY);
  sessionStorage.removeItem(ENROLMENT_KIND_KEY);
}

// POST /api/admin/auth/2fa/enrol Bearer enrolmentToken -> { secret, otpauthUri, issuer, account }
// POST /api/auth/support/2fa/enrol Bearer enrolmentToken -> { secret, otpauthUrl, message }
export function enrolTwoFactor(kind) {
  const path = kind === 'support' ? '/api/auth/support/2fa/enrol' : '/api/admin/auth/2fa/enrol';
  return apiFetch(path, { method: 'POST', token: getEnrolmentToken(), body: '{}' });
}
// Admin verify { totpCode } -> session + recoveryCodes. Support verify { code } -> { totpEnabled }.
export function verifyTwoFactor(kind, code) {
  if (kind === 'support') {
    return apiFetch('/api/auth/support/2fa/verify', {
      method: 'POST', token: getEnrolmentToken(), body: JSON.stringify({ code }),
    });
  }
  return apiFetch('/api/admin/auth/2fa/verify', {
    method: 'POST', token: getEnrolmentToken(), body: JSON.stringify({ totpCode: code }),
  });
}
// POST /api/auth/support/accept-invite { token, name, password, confirmPassword }
// -> 201 { user, totpEnrolmentRequired, enrolmentToken }
export function acceptInvite(body) {
  return apiFetch('/api/auth/support/accept-invite', {
    method: 'POST', token: null, body: JSON.stringify(body),
  });
}

// --- S1-43: invite support staff ---
// POST /api/admin/support/invites { email } Bearer super_admin (2FA-verified)
// -> 201 { email, role: "platform_support", expiresAt, message }
// Errors: 400 VALIDATION_ERROR, 409 EMAIL_EXISTS, 403 FORBIDDEN, 401 UNAUTHORIZED.
// A new invite for the same email supersedes any pending one. No pending-list
// or resend endpoint exists in the backend contract yet.
export function inviteSupportStaff(email) {
  return apiFetch('/api/admin/support/invites', {
    method: 'POST', body: JSON.stringify({ email }),
  });
}

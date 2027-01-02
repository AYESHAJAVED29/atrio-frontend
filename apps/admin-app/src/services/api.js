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
  clearPendingLogin();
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
  clearPendingLogin();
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
// Email/password held only in memory between the password and code steps,
// because POST /api/admin/auth/login needs them again with totpCode/recoveryCode.
// The password is never written to sessionStorage/localStorage; a page reload
// during the code step simply returns the admin to the login screen.
let pendingLogin = null;
export function storePendingLogin(email, password) {
  pendingLogin = { email, password };
  sessionStorage.removeItem(PENDING_KEY); // purge any legacy stored password
}
export function getPendingLogin() {
  return pendingLogin;
}
export function clearPendingLogin() {
  pendingLogin = null;
  sessionStorage.removeItem(PENDING_KEY);
}

async function rawFetch(path, options = {}) {
  const { token: tokenOption, ...rest } = options;
  const token = tokenOption !== undefined ? tokenOption : getAdminAccessToken();
  const res = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

function toError(res, data) {
  const err = new Error(
    data.error?.message || data.message || `Request failed (${res.status})`
  );
  err.status = res.status;
  err.code = data.error?.code;
  err.retryAfterSeconds =
    data.error?.retryAfterSeconds ??
    (Number(res.headers.get('Retry-After')) || undefined);
  err.data = data;
  return err;
}

let refreshInFlight = null;
// Rotating refresh (single-flight; presented refresh token is single-use).
export function refreshAdminAccessToken() {
  if (!refreshInFlight) {
    refreshInFlight = (async () => {
      const refreshToken = localStorage.getItem(REFRESH_KEY);
      if (!refreshToken) throw new Error('No refresh token');
      const { res, data } = await rawFetch('/api/auth/refresh', {
        method: 'POST', token: null, body: JSON.stringify({ refreshToken }),
      });
      if (!res.ok) { clearAdminSession(); throw toError(res, data); }
      storeAdminSession(data);
      return data;
    })().finally(() => { refreshInFlight = null; });
  }
  return refreshInFlight;
}

export async function apiFetch(path, options = {}) {
  let { res, data } = await rawFetch(path, options);
  // Access token expired: refresh exactly once and retry once. Only for
  // normal session calls (no explicit token override, e.g. enrolment/login).
  if (res.status === 401 && options.token === undefined &&
      localStorage.getItem(REFRESH_KEY) &&
      !path.startsWith('/api/auth/refresh') &&
      !path.startsWith('/api/auth/logout')) {
    try {
      await refreshAdminAccessToken();
      ({ res, data } = await rawFetch(path, options));
    } catch { /* fall through with the original 401 */ }
  }
  if (!res.ok) throw toError(res, data);
  return data;
}

// POST /api/auth/logout revokes the session family; always clear locally.
export async function adminLogout() {
  try {
    await rawFetch('/api/auth/logout', {
      method: 'POST',
      body: JSON.stringify({
        refreshToken: localStorage.getItem(REFRESH_KEY) || undefined,
      }),
    });
  } catch { /* local sign-out must not be blocked by network failure */ }
  clearAdminSession();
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
// Enrolment kind decides endpoints: super_admin uses /api/admin/auth/2fa/*,
// platform_support uses /api/auth/support/2fa/*. Both verifies return a full
// session plus one-time recoveryCodes.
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
// Admin verify { totpCode } / support verify { code } -> session + recoveryCodes.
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
// A new invite for the same email supersedes any pending one.
export function inviteSupportStaff(email) {
  return apiFetch('/api/admin/support/invites', {
    method: 'POST', body: JSON.stringify({ email }),
  });
}

// GET /api/admin/support/invites -> { invites: [{ id, email, role, status,
// sentAt, createdAt, expiresAt, invitedBy }] } (pending only, newest first)
export function listPendingInvites() {
  return apiFetch('/api/admin/support/invites');
}
// POST /api/admin/support/invites/:id/resend -> 201 new invite (fresh expiry;
// old link then returns INVITE_REVOKED). 404 INVITE_NOT_FOUND,
// 409 INVITE_ALREADY_USED / INVITE_REVOKED / EMAIL_EXISTS.
export function resendInvite(id) {
  return apiFetch(`/api/admin/support/invites/${encodeURIComponent(id)}/resend`, {
    method: 'POST', body: '{}',
  });
}
// DELETE /api/admin/support/invites/:id -> 200 { ..., status: "revoked" }
export function revokeInvite(id) {
  return apiFetch(`/api/admin/support/invites/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// GET /api/admin/support/accounts -> { accounts: [{ id, name, email,
// twoFactorEnabled, createdAt, deactivatedAt }] } (super_admin only)
export function listSupportAccounts() {
  return apiFetch('/api/admin/support/accounts');
}
// POST /api/admin/support/accounts/:id/deactivate ends the account's sessions.
export function deactivateSupportAccount(id) {
  return apiFetch(`/api/admin/support/accounts/${encodeURIComponent(id)}/deactivate`, {
    method: 'POST', body: '{}',
  });
}

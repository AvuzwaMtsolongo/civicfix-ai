'use client';

export type SessionUser = {
  access_token: string;
  role: 'user' | 'admin';
  full_name: string;
};

const KEY = 'civicfix_session';

export function saveSession(session: SessionUser) {
  localStorage.setItem(KEY, JSON.stringify(session));
}

export function getSession(): SessionUser | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearSession() {
  localStorage.removeItem(KEY);
}

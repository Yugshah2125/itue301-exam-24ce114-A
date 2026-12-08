/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const AUTH_STORAGE_KEY = 'swiftparcel_auth';

const EMPTY_AUTH = {
  customer: null,
  token: null,
  role: null,
};

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return EMPTY_AUTH;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return EMPTY_AUTH;
    return {
      customer: parsed.customer ?? null,
      token: parsed.token ?? null,
      role: parsed.role ?? null,
    };
  } catch {
    return EMPTY_AUTH;
  }
}

export const AuthContext = createContext({
  ...EMPTY_AUTH,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readStoredAuth);

  const login = (data = {}) => {
    const nextAuth = {
      customer: data.customer ?? data.user ?? null,
      token: data.token ?? null,
      role: data.role ?? data.customer?.role ?? data.user?.role ?? null,
    };
    setAuth(nextAuth);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth));
    } catch {
      // Ignore storage quota errors
    }
  };

  const logout = () => {
    setAuth(EMPTY_AUTH);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AuthContext.Provider
      value={{
        customer: auth.customer,
        token: auth.token,
        role: auth.role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

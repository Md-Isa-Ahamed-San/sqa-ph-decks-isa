"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { DEMO_ACCOUNT } from "~/lib/practice/mock-data";

interface Account {
  name: string;
  email: string;
  password: string;
}

interface Session {
  name: string;
  email: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: Session | null;
  ready: boolean;
  login: (email: string, password: string) => AuthResult;
  register: (
    name: string,
    email: string,
    password: string,
    confirmPassword: string,
  ) => AuthResult;
  logout: () => void;
  updateName: (name: string) => void;
}

const ACCOUNTS_KEY = "practice_accounts";
const SESSION_KEY = "practice_session";

const AuthContext = createContext<AuthContextValue | null>(null);

function loadAccounts(): Account[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [DEMO_ACCOUNT];
    const parsed = JSON.parse(raw) as Account[];
    return parsed.length > 0 ? parsed : [DEMO_ACCOUNT];
  } catch {
    return [DEMO_ACCOUNT];
  }
}

function saveAccounts(accounts: Account[]) {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw) as Session);
      } catch {
        setUser(null);
      }
    }
    if (!window.localStorage.getItem(ACCOUNTS_KEY)) {
      saveAccounts([DEMO_ACCOUNT]);
    }
    setReady(true);
  }, []);

  function login(email: string, password: string): AuthResult {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      return { ok: false, error: "Email and password are required." };
    }
    const accounts = loadAccounts();
    const account = accounts.find(
      (a) => a.email.toLowerCase() === trimmedEmail,
    );
    if (!account || account.password !== password) {
      return { ok: false, error: "Invalid email or password." };
    }
    const session: Session = { name: account.name, email: account.email };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  }

  function register(
    name: string,
    email: string,
    password: string,
    confirmPassword: string,
  ): AuthResult {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      return { ok: false, error: "All fields are required." };
    }
    if (!emailPattern.test(trimmedEmail)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    if (password.length < 8) {
      return { ok: false, error: "Password must be at least 8 characters." };
    }
    if (password !== confirmPassword) {
      return { ok: false, error: "Passwords do not match." };
    }

    const accounts = loadAccounts();
    if (accounts.some((a) => a.email.toLowerCase() === trimmedEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const newAccount: Account = {
      name: trimmedName,
      email: trimmedEmail,
      password,
    };
    saveAccounts([...accounts, newAccount]);

    const session: Session = { name: newAccount.name, email: newAccount.email };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  }

  function logout() {
    window.localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  function updateName(name: string) {
    const trimmed = name.trim();
    if (!trimmed || !user) return;
    const accounts = loadAccounts().map((a) =>
      a.email === user.email ? { ...a, name: trimmed } : a,
    );
    saveAccounts(accounts);
    const session: Session = { name: trimmed, email: user.email };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
  }

  return (
    <AuthContext.Provider
      value={{ user, ready, login, register, logout, updateName }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

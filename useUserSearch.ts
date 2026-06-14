import { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { UserProfile, setCurrentUser, getStoredUid, getUser, createUser, reloadStore } from "@/lib/store";

interface AuthState {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
}

interface AuthContextValue extends AuthState {
  login: (name: string, email: string, photoURL?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ profile: null, loading: true, error: null });
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const storedUid = getStoredUid();
    if (storedUid) {
      reloadStore();
      const profile = getUser(storedUid);
      if (profile && profile.status === "active") {
        setCurrentUser(profile);
        setState({ profile, loading: false, error: null });
        return;
      }
    }
    setCurrentUser(null);
    setState({ profile: null, loading: false, error: null });
  }, []);

  const login = useCallback(async (name: string, email: string, photoURL: string = "") => {
    setState((s) => ({ ...s, error: null, loading: true }));
    try {
      if (!name.trim() || !email.trim()) throw new Error("Name and email are required.");
      const profile = createUser(name.trim(), email.trim(), photoURL.trim());
      if (profile.status === "banned") {
        setCurrentUser(null);
        setState({ profile: null, loading: false, error: "Your account has been suspended." });
        return;
      }
      setCurrentUser(profile);
      setState({ profile, loading: false, error: null });
    } catch (err) {
      setState((s) => ({ ...s, loading: false, error: err instanceof Error ? err.message : "Authentication failed." }));
    }
  }, []);

  const logout = useCallback(async () => {
    setCurrentUser(null);
    setState({ profile: null, loading: false, error: null });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

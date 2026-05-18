import { createContext, useContext, useEffect, useState } from "react";

import { clearSession, readSession, writeSession } from "@/lib/auth-storage";
import type { AuthSession, LoginCredentials } from "@/types/product";
import { loginRequest } from "@/lib/services";
import { queryClient } from "@/lib/queryClient";

type AuthContextValue = {
  session: AuthSession | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setSession(readSession());
    setIsHydrated(true);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const authenticatedSession = await loginRequest(credentials);
    writeSession(authenticatedSession);
    setSession(authenticatedSession);
  };

  const logout = () => {
    clearSession();
    setSession(null);
    queryClient.removeQueries();
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: Boolean(session),
        isHydrated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
};

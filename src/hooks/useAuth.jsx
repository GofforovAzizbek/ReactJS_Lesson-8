import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authService } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("admin_token"));

  useEffect(() => {
    if (token) {
      localStorage.setItem("admin_token", token);
      return;
    }

    localStorage.removeItem("admin_token");
  }, [token]);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      token,
      async login(credentials) {
        const nextToken = await authService.login(credentials);
        setToken(nextToken);
      },
      logout() {
        setToken("");
      },
    }),
    [token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}

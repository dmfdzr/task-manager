import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getMe, loginUser, registerUser } from "../services/authService.js";

const AuthContext = createContext(null);
const tokenKey = "plannr_token";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey));
  const [user, setUser] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(Boolean(token));

  const persistSession = useCallback((session) => {
    localStorage.setItem(tokenKey, session.token);
    setToken(session.token);
    setUser(session.user);
  }, []);

  const login = useCallback(
    async (payload) => {
      const session = await loginUser(payload);
      persistSession(session);
      return session.user;
    },
    [persistSession]
  );

  const register = useCallback(
    async (payload) => {
      const session = await registerUser(payload);
      persistSession(session);
      return session.user;
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(tokenKey);
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      if (!token) {
        setIsBootstrapping(false);
        return;
      }

      try {
        const nextUser = await getMe();
        if (isMounted) setUser(nextUser);
      } catch {
        if (isMounted) logout();
      } finally {
        if (isMounted) setIsBootstrapping(false);
      }
    }

    bootstrap();

    function handleForcedLogout() {
      if (isMounted) logout();
    }

    window.addEventListener("auth:logout", handleForcedLogout);

    return () => {
      isMounted = false;
      window.removeEventListener("auth:logout", handleForcedLogout);
    };
  }, [logout, token]);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      isBootstrapping,
      login,
      logout,
      register,
      token,
      user,
      setUser,
    }),
    [isBootstrapping, login, logout, register, token, user]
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

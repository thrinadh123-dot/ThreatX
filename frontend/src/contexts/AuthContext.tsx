import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { loginUser, logoutUser } from "@/services/apiHandlers";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AuthUser {
  email: string;
  name: string;
  role: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true); // true during initial session restore

  // Auto-restore session on app load
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("threatx_token");
      const storedUser = localStorage.getItem("threatx_user");
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch {
      // Corrupted storage — clear it
      localStorage.removeItem("threatx_token");
      localStorage.removeItem("threatx_user");
    } finally {
      setLoading(false);
    }
  }, []);

  // login() — calls API, stores token, returns success flag
  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    try {
      const data = await loginUser(email, password);
      localStorage.setItem("threatx_token", data.token);
      localStorage.setItem("threatx_user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      return true;
    } catch {
      // API failed — fall back to mock credentials for demo
      const isValidMock = (email === "admin@gmail.com" && password === "1234");

      if (isValidMock) {
        const mockUser: AuthUser = { email, name: "Operator", role: "admin" };
        const mockToken = "mock_token_" + Date.now();
        localStorage.setItem("threatx_token", mockToken);
        localStorage.setItem("threatx_user", JSON.stringify(mockUser));
        setToken(mockToken);
        setUser(mockUser);
        return true;
      }
      return false;
    }
  }, []);

  // logout() — clears session and redirects to login
  const logout = useCallback(() => {
    try {
      logoutUser(); // best-effort, don't await
    } catch {
      // ignore
    }
    localStorage.removeItem("threatx_token");
    localStorage.removeItem("threatx_user");
    setToken(null);
    setUser(null);
    toast.info("Logged out successfully.");
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

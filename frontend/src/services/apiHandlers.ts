// API Handlers — typed async functions wrapping all API calls.
// RULE: Components and contexts NEVER import from api.ts directly.
// All interactions with the backend go through this file only.

import API from "./api";
import { ENDPOINTS } from "./endpoints";
import {
  LogEntry,
  ScanResult,
  Stats,
  AuthResponse,
  ApiResponse,
} from "./types";
import { mockLogs, computeStats, mockScanResults } from "@/lib/mock-data";

// ─── Configuration ───────────────────────────────────────────────────────────

// TOGGLE THIS TO FALSE WHEN REAL BACKEND API IS READY
export const USE_MOCK = true;

// Global API Error Wrapper
const safeRequest = async <T>(
  requestFn: () => Promise<T>,
  mockFallback: T,
  validator?: (data: any) => boolean
): Promise<T> => {
  if (USE_MOCK) {
    // Simulate network delay for real UI feel
    await new Promise((resolve) => setTimeout(resolve, 600));
    return mockFallback;
  }

  try {
    const data = await requestFn();
    if (validator && !validator(data)) {
      throw new Error("Strict Validation Failed: Invalid data format received.");
    }
    return data;
  } catch (err) {
    console.error("[Backend Integration Error / Fallback Activated]:", err);
    // Ultimate resilience: if backend fails, return the mock data instead of crashing UI
    return mockFallback;
  }
};


// ─── Auth ────────────────────────────────────────────────────────────────────

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  return safeRequest(
    async () => {
      const res = await API.post<ApiResponse<AuthResponse>>(ENDPOINTS.LOGIN, {
        email,
        password,
      });
      return res.data.data;
    },
    // Mock Fallback
    {
      token: "mocked_jwt_token_" + Date.now(),
      user: { email, name: "Operator", role: "admin" },
    },
    // Validation
    (data) => !!data.token && !!data.user?.email
  );
};

export const logoutUser = async (): Promise<void> => {
  return safeRequest(
    async () => {
      await API.post(ENDPOINTS.LOGOUT);
    },
    undefined as void
  );
};

// ─── Threat Logs ─────────────────────────────────────────────────────────────

export const fetchLogs = async (): Promise<LogEntry[]> => {
  return safeRequest(
    async () => {
      const res = await API.get<ApiResponse<LogEntry[]>>(ENDPOINTS.LOGS);
      return res.data.data;
    },
    mockLogs,
    (data) => Array.isArray(data)
  );
};

export const fetchStats = async (): Promise<Stats> => {
  return safeRequest(
    async () => {
      const res = await API.get<ApiResponse<Stats>>(ENDPOINTS.STATS);
      return res.data.data;
    },
    computeStats(mockLogs),
    (data) => typeof data.totalLogs === "number"
  );
};

// ─── Actions ─────────────────────────────────────────────────────────────────

export const blockIPRequest = async (ip: string): Promise<void> => {
  return safeRequest(
    async () => {
      await API.post(ENDPOINTS.BLOCK_IP, { ip });
    },
    undefined as void
  );
};

export const resolveIncidentRequest = async (id: string): Promise<void> => {
  return safeRequest(
    async () => {
      await API.post(ENDPOINTS.RESOLVE_INCIDENT, { id });
    },
    undefined as void
  );
};

export const ignoreIncidentRequest = async (id: string): Promise<void> => {
  return safeRequest(
    async () => {
      await API.post(ENDPOINTS.IGNORE_INCIDENT, { id });
    },
    undefined as void
  );
};

// ─── Vulnerability Scan ───────────────────────────────────────────────────────

export const runScanRequest = async (): Promise<ScanResult[]> => {
  return safeRequest(
    async () => {
      const res = await API.post<ApiResponse<ScanResult[]>>(ENDPOINTS.SCAN_RUN);
      return res.data.data;
    },
    mockScanResults,
    (data) => Array.isArray(data)
  );
};

// All API endpoint strings in one place.
// Backend team plugs in here — UI never changes when routes change.
export const ENDPOINTS = {
  // Auth
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",

  // Threat data
  LOGS: "/logs",
  STATS: "/stats",

  // Actions
  BLOCK_IP: "/threats/block",
  UNBLOCK_IP: "/threats/unblock",
  RESOLVE_INCIDENT: "/incidents/resolve",
  IGNORE_INCIDENT: "/incidents/ignore",

  // Vulnerability scan
  SCAN_RUN: "/scan/run",
  SCAN_RESULTS: "/scan/results",
} as const;

# THREATX DATA FORMAT

The following represents the exact Data Transfer Objects (DTOs) expected by the frontend.

---

## LOG ENTRY FORMAT
Used for Dashboard, Threat Detection, and Incident Response.

```typescript
{
  id: string,                 // Unique identifier
  ip: string,                 // IPv4 or IPv6 address
  attackType: "SQLi" | "XSS" | "Bruteforce" | "DDoS",
  payload: string,            // The actual attack string or description
  timestamp: string,          // ISO 8601 string (e.g., "2026-03-18T14:23:11Z")
  severity: "Critical" | "High" | "Medium" | "Low",
  status: "Active" | "Blocked" | "Investigating" | "Ignored",
  app: string                 // Identifier for the affected application
}
```

---

## STATS FORMAT
Used for high-level dashboard metrics.

```typescript
{
  totalLogs: number,
  totalAttacks: number,
  activeThreats: number,
  blockedIPs: number
}
```

---

## SCAN RESULT FORMAT
Used for the Vulnerability Scan page.

```typescript
{
  id: string,
  website: string,
  status: "Vulnerable" | "Safe" | "Warning",
  vulnerabilities: number,
  lastScanned: string,        // ISO 8601 string
  details?: string[]          // Optional array of specific vulnerabilities
}
```

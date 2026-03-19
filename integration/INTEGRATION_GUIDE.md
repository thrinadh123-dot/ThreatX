# THREATX FRONTEND INTEGRATION GUIDE

Welcome to the backend integration phase of ThreatX. This document outlines how to successfully connect your REST APIs to the prepared frontend.

---

## 🚨 IMPORTANT: UI IMMUTABILITY RULE
**The Frontend UI is FINAL.**
- Do NOT modify UI components (`.tsx` files inside `components/` or `pages/`).
- Do NOT alter Tailwind classes, grid structures, or CSS files.
- All integration logic is completely siloed into the `src/services/` layer and React Contexts.

---

## HOW TO CONNECT BACKEND:

1. **Environment Configuration:**
   Update the `baseURL` in `src/services/api.ts` or provide a `.env` file with `VITE_API_URL`.
   By default, it expects: `http://localhost:8000/api`

2. **API Contract Adherence:**
   Ensure your backend endpoints exactly match the routes and response structures defined in:
   - `integration/API_CONTRACT.md`
   - `integration/DATA_FORMAT.md`
   - `src/services/types.ts`

3. **API Implementation:**
   The frontend completely abstracts network calls. All interactions must go through `src/services/apiHandlers.ts`.

   **DO NOT:**
   - Call endpoints directly inside React components using `fetch` or `axios`.
   - Hardcode tokens (the `api.ts` interceptor automatically injects the `Bearer` token from localStorage).

---

## DATA FLOW ARCHITECTURE

```text
React Component (UI) 
        ↓  (Calls Context Method)
Context Layer (AuthContext / DashboardContext)
        ↓  (Calls API Handler)
API Handler (src/services/apiHandlers.ts)
        ↓  (Sends Network Request)
Axios Instance (src/services/api.ts)
        ↓
Backend (Django / Node / Go)
```

By adhering to this flow, the UI remains perfectly clean and decoupled from network logic.

---

## TESTING CHECKLIST

- [ ] **Auth**: Login returns a valid JWT, and the user is redirected to `/dashboard`. Refreshing the page persists the session via `localStorage`.
- [ ] **Dashboard Load**: The dashboard successfully populates global stats and recent threat logs on mount.
- [ ] **Block IP**: Clicking "Block IP" triggers a successful POST request and instantly moves the row to the "Resolved" section without requiring a hard refresh.
- [ ] **Scan**: Running a scan successfully retrieves the latest vulnerability payload upon completion.

---

## FALLBACK STRATEGY

If the backend API endpoints throw a `500` or the server is unreachable:
- The UI **will not crash**.
- Graceful degradation occurs: the frontend will fall back to its internal static `mock-data.ts` to render the dashboard while showing a `sonner` error toast. Ensure your API handles CORS correctly to avoid silent mock fallbacks during actual integration.

# THREATX API CONTRACT

**Base URL**: `http://localhost:8000/api`

---

## AUTHENTICATION

### POST `/auth/login`

**Request:**
```json
{
  "email": "admin@threatx.io",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "jwt_token_here",
    "user": {
      "email": "admin@threatx.io",
      "name": "Operator",
      "role": "admin"
    }
  }
}
```

---

## LOGS

### GET `/logs`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "ip": "192.168.1.45",
      "attackType": "SQLi",
      "payload": "' OR 1=1 --",
      "timestamp": "2026-03-18T14:23:11Z",
      "severity": "Critical",
      "status": "Active",
      "app": "vastra.io"
    }
  ]
}
```

---

## STATS

### GET `/stats`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalLogs": 25043,
    "totalAttacks": 1293,
    "activeThreats": 45,
    "blockedIPs": 612
  }
}
```

---

## ACTIONS

### POST `/threats/block`

**Request:**
```json
{
  "ip": "192.168.1.45"
}
```

**Response:**
```json
{
  "success": true,
  "message": "IP successfully blocked."
}
```

---

### POST `/scan/run`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "website": "vastra.io",
      "status": "Vulnerable",
      "vulnerabilities": 12,
      "lastScanned": "2026-03-18T13:00:00Z",
      "details": ["SQL Injection in /api/login"]
    }
  ]
}
```

# ThreatX System Architecture

## Overview
ThreatX is a full-stack security dashboard designed for modularity and scalability. The project is split into three main modules:

1. **Frontend**: A React + TypeScript application focused on high-performance security data visualization.
2. **Backend**: A Django-based REST API (Coming Soon) responsible for threat analysis and management.
3. **Integration Layer**: A strictly defined set of API contracts and documentation that governs communication between modules.

## Architecture Diagram (Logical)
```mermaid
graph TD
    UI[Frontend: React/Shadcn] --> |API Calls| CM[State Layer: Context API]
    CM --> |Secure Requests| SL[Service Layer: Axios]
    SL --> |HTTP/JSON| BK[Backend: Django REST]
    IL[Integration Layer: Contracts] -.-> |Defines| BK
    IL -.-> |Defines| SL
```

## Key Principles
- **Separation of Concerns**: UI, Business Logic, and Data Fetching are decoupled.
- **UI Immutability**: All visual elements are finalized; improvements are strictly logical.
- **Data Contract First**: All development starts with defining the API contract.

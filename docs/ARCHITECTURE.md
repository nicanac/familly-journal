# System Architecture: Family Moodboard & Journal

**Version**: 1.0
**Status**: APPROVED Phase 0
**Last Updated**: 2026-01-21

---

## 1. Executive Summary

The **Family Moodboard** is a multi-tenant, private social platform for families. It combines the utility of a shared calendar/kanban board with the emotional connection of a visual journal.

**Core Technical Value Proposition**:
- **Privacy First**: Strict Row Level Security (RLS) ensures data isolation between families.
- **Visual & Interactive**: Heavy focus on media handling and drag-and-drop interfaces using modern web capabilities.
- **Progressive**: Built as a PWA from day one to support mobile usage without app store friction.

---

## 2. Technical Stack & Rationale

| Layer | Choice | Rationale |
|-------|--------|-----------|
| **Framework** | Next.js 16 (App Router) | Best-in-class Server Components for performance; robust routing; PWA support. |
| **Styling** | Tailwind v4 | Zero-runtime CSS, highly design-token friendly for theming. |
| **UI Library** | shadcn/ui | Copy-paste ownership allows customization for the "Cozy" aesthetic. |
| **Database** | Supabase (Postgres) | Relational integrity for complex family data; RLS is critical for tenancy security. |
| **Auth** | Supabase Auth | Native integration with Postgres RLS; supports social + email login. |
| **Storage** | Supabase Storage | S3-compatible, integrated with Auth for private family buckets. |
| **State** | React Query (Client) / Server Actions | Hybrid approach: Server Actions for mutations, React Query for complex client-side interactions (Kanban). |

---

## 3. High-Level Architecture

```mermaid
graph TD
    User[User Device (Mobile/Desktop)]
    CDN[Vercel Edge Network]
    
    subgraph "Vercel (Compute)"
        NextServer[Next.js Server Components]
        NextAPI[Route Handlers / Actions]
    end
    
    subgraph "Supabase (Backend-as-a-Service)"
        Auth[GoTrue Auth]
        DB[(Postgres DB)]
        Storage[Storage Buckets]
        Realtime[Realtime Engine]
    end

    User -->|HTTPS| CDN
    CDN --> NextServer
    NextServer -->|SQL/RPC| DB
    NextAPI -->|SQL/RPC| DB
    User -->|Direct Upload| Storage
    NextServer -->|Signed URLs| Storage
    User -->|WebSocket| Realtime
```

---

## 4. Core Systems Design

### 4.1 Multi-Tenancy & Security (The "Family" Unit)
Security is enforcement at the database layer, not just the application layer.

- **Tenancy Model**: Shared Database, Logic-Separated Tenants.
- **Enforcement**: Postgres RLS (Row Level Security).
- **Rule**: Every table (except `profiles`) MUST have a `family_id` column.
- **Policy Pattern**:
  ```sql
  create policy "Users can view data from their family"
  on table_name for select
  using (
    family_id in (
      select family_id from family_members where user_id = auth.uid()
    )
  );
  ```

### 4.2 The "Cozy" UI System
We depart from standard "SaaS" aesthetics to feel like a digital living room.

- **Design Tokens**:
  - `radius`: Large rounded corners (`1rem`+).
  - `colors`: Warm neutrals (Stone/Sand) background; vibrant accents for creativity.
  - `typography`: Headings = Serif (e.g., *Fraunces* or *Merriweather*); Body = Sans (e.g., *Inter* or *Geist*).
- **Interactions**:
  - Optimistic updates are mandatory for "social" features (likes, moves).
  - Micro-animations for all state changes (entering items, checking boxes).

### 4.3 Media Pipeline (Journal & Vision Board)
Handling user-generated content efficiently.

1.  **Upload**: Client-side direct upload to Supabase Storage (presigned URLs) to avoid server bottlenecks.
2.  **Processing**: Client-side image compression (browser-image-compression) before upload is recommended to save storage/bandwidth.
3.  **Delivery**: Images served via Supabase CDN with aggressive caching.

### 4.4 Kanban & Realtime
The Project Board requires a richer state model than the rest of the app.

- **State Sync**: While Server Actions handle the *commit* to DB, the UI must update *instantly*.
- **Conflict Resolution**: Last-write-wins for MVP.
- **Drafting**: Vision board state should be saved to `localstorage` frequently to prevent data loss before save.

---

## 5. Deployment Strategy

### Environments
- **Preview**: Vercel Preview Deployments (Git branches). Connects to a *staging* Supabase project (ideal) or *prod* (if careful). *Decision: Single Prod DB for MVP to save cost, usually acceptable for MVP if careful with migrations.*
- **Production**: `main` branch -> Vercel Prod.

### CI/CD Checks
1.  **Lint**: `eslint`
2.  **Type Check**: `tsc --noEmit`
3.  **Build**: `next build`

---

## 6. Future Considerations (Scale)

- **Vector Search**: For "Find that one entry about the beach 3 years ago". Supabase `pgvector` can be added easily.
- **Native Mobile**: The PWA approach is a beachhead. If engagement is high, wrapping the Next.js app or building a React Native shell is the next step.
- **Notifications**: Push API for PWA is supported on iOS (16.4+) and Android. We will implement Web Push for "New memory added".

---

**Approved By**: Antigravity (Senior Architect Agent)

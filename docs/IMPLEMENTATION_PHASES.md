# Implementation Phases: Family Moodboard & Journal

**Project Type**: Multi-tenant Web App (Next.js PWA)
**Stack**: Next.js 15 (App Router) + Tailwind v4 + Supabase (Auth, DB, Storage)
**Estimated Total**: 25-30 hours (~4 weeks part-time)

---

## Phase 1: Infrastructure, Auth & Family Context
**Type**: Infrastructure / Database
**Estimated**: 4 hours
**Files**: `package.json`, `next.config.ts`, `lib/supabase/*`, `components/auth/*`, `supabase/migrations/0001_initial.sql`

**Tasks**:
- [x] Initialize Next.js 16 project with Tailwind v4 & Shadcn/ui
- [ ] Setup Supabase project (Auth, DB, Storage)
- [x] Implement Authentication (Sign up/Login)
- [x] Create `families` and `profiles` tables (Multi-tenancy foundation)
- [x] Implement "Create Family" and "Join Family" flows
- [x] Define RLS policies for family isolation

**Verification Criteria**:
- [ ] User can sign up/login
- [ ] User can create a new family (becomes admin)
- [ ] User can join an existing family via invite code
- [ ] Users ONLY see data from their own family (RLS verified)

**Exit Criteria**: Functional auth system where every user belongs to a family context.

---

## Phase 2: Journal & Media Uploads (Moodboard)
**Type**: UI / API / Storage
**Estimated**: 6 hours
**Files**: `app/(dashboard)/journal/*`, `components/journal/*`, `lib/upload.ts`, `supabase/migrations/0002_journal.sql`

**Tasks**:
- [ ] Create `journal_entries` table with text & media support
- [ ] Configure Supabase Storage buckets for private family media
- [ ] Build Journal Feed UI (Masonry or infinite scroll)
- [ ] Build "New Entry" Modal with Image Upload (Drag & drop)
- [ ] Implement optimism/loading states for uploads

**Verification Criteria**:
- [ ] Create entry with text only
- [ ] Create entry with text + multiple images
- [ ] Images load securely (signed URLs or public bucket with path security)
- [ ] Feed updates immediately after posting

**Exit Criteria**: Families can post and view visual possibilities in a shared feed.

---

## Phase 3: Internal Calendar
**Type**: UI / Database
**Estimated**: 4 hours
**Files**: `app/(dashboard)/calendar/*`, `components/calendar/*`, `supabase/migrations/0003_calendar.sql`

**Tasks**:
- [ ] Create `events` table (title, date, type, family_id)
- [ ] Install `react-day-picker` or standard calendar lib
- [ ] Build Monthly Grid View
- [ ] Create simple "Add Event" form
- [ ] Show events in Journal Feed sidebar (optional)

**Verification Criteria**:
- [ ] Add event for future date
- [ ] Event appears on correct calendar day
- [ ] Calendar filters by current family only

**Exit Criteria**: Functional shared calendar for family holidays and events.

---

## Phase 4: Project Kanban Board
**Type**: UI / API (Complex)
**Estimated**: 8 hours (Split into 4a and 4b if needed)
**Files**: `app/(dashboard)/projects/*`, `components/kanban/*`, `supabase/migrations/0004_projects.sql`

**Tasks**:
- [ ] Create `projects`, `columns`, `tasks` tables
- [ ] Build Project Dashboard (List of projects)
- [ ] Build Kanban Board View (Drag and drop using `dnd-kit`)
- [ ] Implement "Move Task" server action
- [ ] Task details modal (comments, assignees)

**Verification Criteria**:
- [ ] Create new Project
- [ ] Create Columns (To Do, In Progress, Done)
- [ ] Create Task and drag between columns
- [ ] Position persists on refresh

**Exit Criteria**: Working Trello-lite interface for family projects.

---

## Phase 5: Vision Boards & Polish
**Type**: UI / PWA
**Estimated**: 6 hours
**Files**: `app/(dashboard)/vision/*`, `public/manifest.json`, `next.config.ts`

**Tasks**:
- [ ] Create free-form Vision Board (simple grid or canvas)
- [ ] PWA Configuration (manifest, icons, service worker)
- [ ] Mobile Responsive check (Touch targets, layout shifts)
- [ ] Performance audit (Image optimization)

**Verification Criteria**:
- [ ] Installable on Mobile (Add to Homescreen)
- [ ] Vision board allows arranging items
- [ ] Lighthouse score > 90

**Exit Criteria**: Polished, installable app ready for family use.

---

## Notes
**Testing Strategy**: Manual verification per phase. RLS Security tests strictly recommended.
**Context Management**: Each phase adds a distinct feature vertical. Database migrations are additive.

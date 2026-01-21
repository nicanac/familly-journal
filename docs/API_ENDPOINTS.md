# API Endpoints: Family Moodboard

**Framework**: Next.js Server Actions (Primary) & Route Handlers
**Auth**: Middleware protects all dashboard routes

---

## Server Actions (Mutations)

### Auth & Family
- `createFamily(name: string)`
- `joinFamily(inviteCode: string)`
- `updateProfile(data: ProfileData)`

### Journal
- `createJournalEntry(formData: FormData)`
  - Handles text + multipart file uploads
  - Uploads to Storage -> Inserts specificDB row

### Calendar
- `createEvent(data: EventData)`
- `deleteEvent(id: string)`

### Kanban
- `createProject(data: ProjectData)`
- `createColumn(projectId: string, title: string)`
- `createTask(columnId: string, title: string)`
- `moveTask(taskId: string, newColumnId: string, newIndex: number)`
  - Optimistic updates critical here

---

## Data Fetching (Server Components)

- `getFamilyFeed(familyId, page)` -> Returns Journal Entries
- `getCalendarEvents(familyId, month)` -> Returns Events
- `getProjectBoard(projectId)` -> Returns Columns + Tasks nested

---

## Realtime (Future)
Supabase Realtime subscriptions in Client Components for:
- Kanban board movements
- Chat/Feed updates

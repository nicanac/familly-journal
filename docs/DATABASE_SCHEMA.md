# Database Schema: Family Moodboard

**Database**: Supabase (Postgres)
**Migrations**: `supabase/migrations/`
**Auth**: Supabase Auth (users managed in `auth.users`)

---

## Tables

### `profiles`
**Purpose**: Public profile info for users (extends `auth.users`)

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | UUID | PK, FK(auth.users.id) | Matches Auth ID |
| email | TEXT | NOT NULL | Copied from auth |
| full_name | TEXT | | Display name |
| avatar_url | TEXT | | |
| current_family_id | UUID | FK(families.id) | For fast context switching |

### `families`
**Purpose**: The tenant/group unit

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | |
| name | TEXT | NOT NULL | e.g. "The Smiths" |
| invite_code | TEXT | UNIQUE | Simple code for joining |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

### `family_members`
**Purpose**: Link users to families (Many-to-Many)

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| family_id | UUID | PK, FK(families.id) | |
| user_id | UUID | PK, FK(profiles.id) | |
| role | TEXT | CHECK(admin, member) | Permissions |

### `journal_entries`
**Purpose**: Feed posts/moodboard items

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | |
| family_id | UUID | FK(families.id) | RLS Context |
| user_id | UUID | FK(profiles.id) | Author |
| content | TEXT | | Text body |
| media_urls | TEXT[] | | Array of image URLs |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

### `events`
**Purpose**: Calendar events

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | |
| family_id | UUID | FK(families.id) | |
| title | TEXT | NOT NULL | |
| start_date | TIMESTAMPTZ | NOT NULL | |
| end_date | TIMESTAMPTZ | | Optional |
| type | TEXT | | holiday, birthday, etc |

### `kanban_projects`
**Purpose**: Project containers

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | |
| family_id | UUID | FK(families.id) | |
| title | TEXT | NOT NULL | |
| description | TEXT | | |

### `kanban_columns`
**Purpose**: List/Columns for projects

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | |
| project_id | UUID | FK(kanban_projects.id) | |
| title | TEXT | NOT NULL | To Do, Done, etc |
| order_index | INT | DEFAULT 0 | For sorting |

### `kanban_tasks`
**Purpose**: Drag-droppable tasks

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | |
| column_id | UUID | FK(kanban_columns.id) | |
| title | TEXT | NOT NULL | |
| description | TEXT | | |
| order_index | INT | DEFAULT 0 | |
| assigned_to | UUID | FK(profiles.id) | |

---

## RLS Policies (Critical)

1. **Families**: Users can read families they belong to via `family_members`.
2. **Profiles**: Public read for authenticated users (or scoped to same family).
3. **Data (Entries, Events, Projects)**:
   - `SELECT`: `auth.uid() IN (SELECT user_id FROM family_members WHERE family_id = resource.family_id)`
   - `INSERT`: `auth.uid() IN (SELECT user_id FROM family_members WHERE family_id = new.family_id)`

---

## Storage Buckets
- `family-media` (Authenticated read/write, Folder per family `family_id/*`)

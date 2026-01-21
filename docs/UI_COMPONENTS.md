# UI Components: Family Moodboard

**Framework**: shadcn/ui + Tailwind v4
**Design System**: Warm, "Cozy" aesthetic (Fonts: Rounded serif headers, Inter body)

---

## Phase 1: Infrastructure (Auth)
**Install**:
```bash
pnpm dlx shadcn@latest add button input label card form dropdown-menu avatar toast
```
**Usage**:
- `card`: Login forms, Family invite cards
- `avatar`: User profiles
- `toast`: Success/Error messages

## Phase 2: Journal (Feed)
**Install**:
```bash
pnpm dlx shadcn@latest add dialog aspect-ratio skeleton scroll-area
```
**Usage**:
- `dialog`: Image preview modal, New Entry modal
- `aspect-ratio`: Standardized media grid
- `skeleton`: Loading states for feed

## Phase 3: Calendar
**Install**:
```bash
pnpm dlx shadcn@latest add calendar popover select
```
**Usage**:
- `calendar`: Main view (custom styled)
- `popover`: Date pickers for forms
- `select`: Event type selector

## Phase 4: Kanban
**Install**:
```bash
pnpm dlx shadcn@latest add badge separator sheet
```
**Usage**:
- `badge`: Task labels
- `sheet`: Task detail side-panel
- `separator`: Column dividers

---

## Icons
**Lucide React**:
- `Home`, `Book`, `Calendar`, `Layout`, `Image`, `Plus`, `MoreHorizontal`

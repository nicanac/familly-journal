---
trigger: always_on
---

## 🔗 Memory Bank

The project uses a structured Memory Bank for documentation in the `/docs/` folder.

## 1. Structural Grounding

- **Source of Truth:** Always refer to the `/docs/` folder. Key documents include:
  - `IMPLEMENTATION_PHASES.md`: The detailed roadmap and task list.
  - `ARCHITECTURE.md`: System design and structure.
  - `DATABASE_SCHEMA.md`: Data model and relationships.
  - `API_ENDPOINTS.md`: API definition.
  - `UI_COMPONENTS.md`: UI component specifications.
- **Session Tracking:** Check `SESSION.md` for the current phase, recent progress, and next actions.
- **Memory Updates:**
  - After completing a task defined in `IMPLEMENTATION_PHASES.md`, mark it as complete in that file.
  - Update `SESSION.md` to reflect the latest status (e.g., "In Progress" to "Complete").
  - Update technical docs (`ARCHITECTURE.md`, `DATABASE_SCHEMA.md`, etc.) if implementation details change.

## 🚨 Critical Rules

- **Documentation First:** Read the relevant `docs/` file before writing code.
- **Keep it Sync:** Code and Docs must stay in sync. If you change the code, update the docs.

## 🤖 Agent Rules

Detailed coding rules are in `.agent/rules/`:

- [Architecture](.agent/rules/architecture.md)
- [Workflows](.agent/workflows/workflows.md)
- [Skills](.agent/skills/skill-name/SKILL.md)
- [Git Conventions](.agent/rules/git.md)

## 🔄 Autonomous Loop

1. **Read Context:** Start by reading `SESSION.md` and `IMPLEMENTATION_PHASES.md`.
2. **Execute:** Perform the next task.
3. **Update Memory:** Update `SESSION.md` and `IMPLEMENTATION_PHASES.md` upon completion.
---
description: Backend and frontend rules for new code.
---

# Conventions

## Everywhere

- Use absolute `@/` imports in both apps.
- Prefer string concatenation over template literals for short values.
- Avoid long ternaries; use `if` blocks or a lookup map.
- Inline short `if` bodies on one line.
- Extract function calls out of arguments and conditions into named variables first.
- Never use `any`.
- Do not add comments that restate the code.

## Backend

- Utilities live in `apps/api/src/lib/utils.ts` with brief multiline JSDoc and no `@param` or `@returns` tags.
- Use `fmt("%s", value)` for composed log and detail strings.
- Controllers are plain Express 5 async functions; no custom async wrapper.
- Repositories use the Drizzle relational query API.
- Emit events from services, never from repositories.
- Validate every request body and query with Zod.

## Frontend

- Route-level pages live in `src/pages`; domain pieces and providers live in `features/<domain>`.
- Shared components live under the category folders in `components/` (foundations, controls, forms, display, surfaces, navigation, overlays, tables, charts, layout).
- Custom components use `tv` and compound parts when they own internal structure; keep previews/presets as thin compositions.
- Refs are normal props; no `withRef`.
- No focus rings; focused fields only get a stronger border.
- No arbitrary Tailwind values; prefer tokens and standard scale.
- Variant calls are extracted before `cn`.
- See **Design system → Components → Composition** before adding a variant that swaps internal markup.
- Conditional `cn` takes one object, with `className` last.
- Use `{cond && ...}` instead of `cond ? ... : null`.
- Pages compose `PageLayout`, `PageContent`, `ContentLayout`, and `Section`; do not add manual vertical padding.
- Pages stay almost unstyled. Use components as plug-and-play pieces; add classes only for placement or width when the component API has no prop for it.
- Cards follow the rules in **Design system → Surfaces and cards**.
- Icon-only buttons use the Button `tooltip` prop; groups use `GroupWrapper` with `md`/`icon` sizes.

## Scripts

- Every package script contains only the plain command.
- Root scripts delegate with `--recursive` and expose no package-specific flags.

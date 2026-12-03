---
description: The small set of structural theme tokens and the colors that stay in Tailwind.
---

# Tokens

All theme tokens are declared in `apps/web/src/index.css` under `@theme`. The file stays small on purpose: it holds structure, not a color palette for every state.

## Structural tokens

| Token                    | Role                                   |
| ------------------------ | -------------------------------------- |
| `--color-canvas`         | Page background                        |
| `--color-surface`        | Cards, dialogs, sheets                 |
| `--color-surface-muted`  | Footer strips, hover fill, code blocks |
| `--color-ink`            | Primary text                           |
| `--color-ink-muted`      | Secondary text                         |
| `--color-subtle`         | Disabled and decorative lines          |
| `--color-line`           | Borders and dividers                   |
| `--color-on-dark`        | Text on always-dark surfaces           |
| `--color-on-dark-soft`   | Fills on always-dark surfaces          |
| `--color-overlay`        | Scrim behind overlays                  |
| `--color-accent-surface` | Accent fill and accent text            |
| `--color-accent-ink`     | Readable text on the accent surface    |

`--font-sans`, `--font-mono`, and `--container-safe` complete the list.

## Themes

Light values live in `@theme`; `[data-theme="dark"]` overrides only the tokens that change. Always-dark surfaces use `on-dark` and never flip, so they are declared once.

## Color usage

- Use `bg-surface`, `text-ink`, `border-line`, and friends.
- Accent is reserved for primary actions, links, and selected controls (switch, checkbox, radio, slider), active navigation, selected menu options, selected rows, the active tab indicator, and heading labels, never for status. The light theme uses dark teal with white ink; dark mode flips to a light teal surface with the dark teal ink so buttons and links stay readable.
- Use Tailwind built-ins for semantic states: `emerald-500` success, `amber-500` warning, `rose-500` danger, `sky-500` info, `violet-500` pending.
- Use soft fills as `bg-emerald-500/15`.
- Use `emerald-200` through `emerald-500` for heat levels.
- Do not add state colors to `index.css`; they belong in the implementation.

## Inline styles

- Links use `TextLink`: `font-medium text-accent-surface` with a trailing arrow-up-right icon, and no underline or text decoration. The link inherits the surrounding text size.
- Inline code uses `rounded-md bg-surface-muted px-1 py-0.5 font-mono text-xs text-ink`.
- Multiline code lives in a `Card`, never in the type scale.

## Radius

One container radius: `rounded-lg`. It applies to cards, dialogs, sheets, menus, skeletons, and rows. `rounded-full` is for pills, badges, and avatars; `rounded-xs` is reserved for tiny heat cells.

## Rules

- No arbitrary Tailwind values (`text-[13px]`, `w-[42rem]`).
- Prefer standard spacing and theme tokens.
- Do not add opacity hacks where a token already exists.

# Design system foundation

**Direction:** The Minimalist Engineer — Swiss editorial minimalism, structured grids, generous whitespace, typography led hierarchy, and restrained interaction.

## Tokens

| Token  | Value     | Purpose                  |
| ------ | --------- | ------------------------ |
| Paper  | `#F7F7F2` | Default canvas           |
| Ink    | `#171717` | Primary text             |
| Stone  | `#EAEAE4` | Rules and quiet surfaces |
| Muted  | `#626262` | Secondary text           |
| Forest | `#365C49` | Accent and focus         |

Tokens live as CSS variables and Tailwind v4 theme colors. The default is light; variable based colors leave room for a later dark theme.

## Typography and layout

- Geist for prose and headings; Geist Mono for labels and technical details.
- `display`, `heading`, `body-large`, and `eyebrow` establish the initial hierarchy.
- The page container caps at 80rem, with responsive gutters.
- Spacing variables use a 0.25rem base and selected larger steps; Tailwind utilities handle component spacing.

## Accessibility and motion

- Focus-visible outlines use Forest and an offset so keyboard focus is clear.
- Motion is optional and must respect `prefers-reduced-motion`.
- Final components should be checked for contrast, keyboard operation, semantic structure, and small-screen behavior.

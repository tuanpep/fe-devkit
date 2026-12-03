# UI

Use the installed component library and its default styles. For `@mantine/core`, that is Mantine (`@fe-mantine` for props). For `antd`, map `@fe-ui` patterns to Ant components. Do not introduce the other library.

Feature screens live in `modules/<feature>/components/`. Shared chrome and controls live in `modules/ui/` and accept **plain props only** (strings, numbers, booleans, callbacks). A prop that needs a feature type belongs in the feature.

Add a CSS module only when the component library cannot express the layout or interaction. Do not restyle a library control to mimic a second design system.

`"use client"` goes on the screen file that handles input. Split screens by reason to change (list, detail, form, chrome), not by line count.

## Accessibility

Every control has a visible label or `aria-label`. Keyboard focus stays visible. Field errors use the library's error prop. Tests prefer `getByRole`. Keep an existing skip link.

## Copy

Short labels. Help text only when the user cannot proceed without it. Follow root `AGENTS.md` for product tone, and [i18n](i18n.md) for where the string lives.

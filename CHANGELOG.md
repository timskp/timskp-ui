# Changelog

## 0.2.4
- Footer: no empty brand block or grid gap when there are no columns, brand or socials.

## 0.2.3
- `.theme-dark` forces the dark tokens inside any element (replaces hand-copied dark values).

## 0.2.2
- Type token `text-faq` renamed to `text-md`; new `text-4xs`.
- Footer: brand block aligns left, link labels do not wrap.

## 0.2.1
- Footer: `bottomClass` prop.

## 0.2.0
- Renamed to timui (`@timskp/timui`, repo `timskp/timui`).
- Components rewritten with Tailwind v4 utilities over the tokens; no more hard-coded sizes or colors.
- New small type tokens: `text-3xs`, `text-2xs`, `text-label`, `text-small`, `text-faq`.
- New: `IconButton`, `NavLink`. `Header` now has slots and layout options; `Footer` is column-driven.
- `ThemeToggle` reads `theme-color` from the `--color-bg` token and follows the OS theme until the user chooses.
- Removed unused spacing and font-size variables.

## 0.1.0
- Tokens (color, font, space, type, motion), dark and light themes, generated Tailwind v4 `@theme`.
- Base styles and the `.frame` corner-marked panel, extracted from timlib.
- Components: Button, Badge, Card, Header, Footer, Faq, CopyBlock, ThemeToggle, Icon.

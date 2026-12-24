# Changelog

## 0.15.0
- `TabBar` rebuilt: constant height, no safe-area sizing, room reserved without `:has`. Put it first in `<body>` and drop `viewport-fit=cover`.

## 0.14.0
- Phones: no page transitions, no smooth scrolling, no motion in `TabBar` or bottom sheets.

## 0.13.2
- `ThemeToggle`: shorter pause before the theme changes on long pages.

## 0.13.1
- `TabBar`: items no longer move while the page is still loading.

## 0.13.0
- `ThemeToggle`: the whole screen changes in one cross-fade (`theme-switching` replaces `theme-transitioning`).
- `TabBar`: the tapped destination is marked at once.
- Cookie banner waits for a prerendered page to be shown.

## 0.12.4
- `TabBar` stays fixed and in front during page transitions.
- `Icon`: `sliders`.

## 0.12.3
- `Select`: the menu stays inside the screen wherever the trigger is, and counts the phone tab bar before opening downwards.
- Touch screens: no more hover effects stuck after a tap (card corners, arrow icon, `Select` focus border).

## 0.12.2
- `Wordmark`: the metal asset is 1920px wide (75 KB instead of 270 KB).

## 0.12.0
- `TabBar`: bottom navigation for phones; `--tab-bar-height` / `--tab-bar-space`, and the cookie banner sits above it.
- `Modal` `sheet`: opens from the bottom.
- `Footer` `compact`: no link columns below `lg`.
- `Icon`: navigation icons.

## 0.11.2
- `CookieConsent`: a site can replace any banner or dialog text through `window.timskpConsentCopy` (per language). Empty values keep the default.

## 0.11.1
- Fix: icon paths moved to `social-paths.ts` (0.11.0 failed to build). Includes everything from 0.11.0 below.

## 0.11.0
- `SocialIcon` now covers X, Facebook, TikTok, Pinterest, Discord, Twitch, Bluesky, Dribbble, Behance and Medium. Unknown platforms keep rendering as a text button.

## 0.10.0
- New `SocialIcon` (official Instagram, YouTube, Threads and GitHub marks, Simple Icons CC0). `Footer` socials now render as icon buttons (`platform` or the label picks the icon, the label is the accessible name).

## 0.9.0
- New `CookieConsent` (banner + preferences dialog), replacing the old standalone `consent.js`. Colors, fonts and motion come from the timui tokens, enter and exit animate (rise and fade, dialog over a darkening scrim), buttons sit on the left, "Reject all" is as easy as "Accept all", options use the timui switch look, and the dialog has Esc, focus trap and focus return. Texts in EN, PT and ES (from `<html lang>`). Storage (`timskp-consent`), Google Consent Mode, the `timskp:consent` event and `[data-open-cookie-prefs]` work as before.

## 0.8.0
- New `Wordmark`: the full timskp logo (symbol and name) with the same metallic finish as `BrandMark`, rendered once from the original logo with the chromatic-metal shader (no shader at runtime). `Footer` `mark` now shows it edge to edge on the content margins, flush with the page bottom and cut on the horizontal, with no band or box. The light theme inverts the metal.

## 0.7.1
- `Select`: `inline`, `ariaLabel` and `inputAttrs` props for toolbars, and a `tk-select-set` event to set the value from script without emitting.

## 0.7.0
- New `ArrowIcon` (`direction="right|left|up-right"`): on hover or keyboard focus of the parent link, button or `.group` the arrow leaves the way it points and a copy enters from the opposite side inside a clipped box. Nothing shifts; still under `prefers-reduced-motion`. Use it for every arrow in a button, link or card.
- `Footer` external links use it.

## 0.6.0
- `Disclosure` is now a button + animated panel (height and opacity, both ways, `triggerClass` prop) instead of `<details>`.
- Shared `.tk-collapse` panel and `--duration-slow` token. Alert dismiss collapses out, Modal fades out on close and on Escape, menus keep their fade while staying out of the tab order when closed. All respect `prefers-reduced-motion`.

## 0.5.5
- `Breadcrumb`: smaller (`text-label`) and quieter, current page in muted color. Place it inside the page content above the title, not in a bar.

## 0.5.4
- `Button`: no lift or icon movement on hover. The primary button keeps only light (sweep), color, border and glow.

## 0.5.3
- Hide the browser clear button on `type=search`.

## 0.5.2
- Right gutter subtracts the scrollbar width (`--scrollbar-w`, set by Header), so the visible distance from the window edge is the same left and right.

## 0.5.1
- `--gutter` is now 1.75rem on large screens (was 2.5rem), the original header left distance; right side and body shrink to match it.

## 0.5.0
- New: `Switch`, `SearchInput` (clear button), `FileInput` (drag and drop), `Slider`, `Alert` (info/success/warning/error), `Progress`, `Disclosure` (styled details), `Tooltip`, `Modal` (native dialog, open with `data-tk-modal-open="id"`).
- `--color-warning` token (dark and light).

## 0.4.0
- Form controls with the timskp look (no browser-default widgets): `Input`, `Textarea`, `Select` (custom listbox with keyboard, screen-reader and touch support, form reset, emits `change` on its hidden input), `Checkbox`, `Radio`, `RadioGroup`, and the shared `FieldShell` (label, hint, error, required).
- Base: thin themed scrollbars, dark autofill, `.tk-menu` popover animation.

## 0.3.1
- `Button`: `caps` prop; sizes are now sm (h-8), md (h-10, text-xs), lg (h-11); icons inside nudge right on hover.

## 0.3.0
- `--gutter` token and `px-gutter` / `pl-gutter` / `pr-gutter` utilities: header, body and footer share one left/right padding. `Header` and `Footer` use it; `scrollbar-gutter: stable` keeps it identical with or without a scrollbar.
- `Breadcrumb` component with schema.org BreadcrumbList JSON-LD.
- `BrandMark` (metallic timskp mark, static image) and `Footer` prop `mark` (shown on a dark band in both themes).
- Primary `Button`: light sweep, lift and emerald glow on hover/focus (respects reduced motion). New `--shadow-glow` token.
- `chevron-right` icon.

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

# timui (@timskp/timui)

timui is the shared design system for the timskp ecosystem (timlib, timtools, timapps): CSS tokens, base styles and Astro components.

Token names mirror the Figma variables (`color/bg` is `--color-bg`). Figma is the reference; change it there first, then here.

## Install

```json
"@timskp/timui": "github:timskp/timui#v0.12.0"
```

The repo is public, so no token is needed in Cloudflare builds. Never commit font files or anything licensed here.

## Use

timui components are styled with Tailwind v4 utilities that read the token variables, so the site needs Tailwind and must scan the package:

```css
/* src/styles/global.css */
@import "tailwindcss";
@import "@timskp/timui/styles/tailwind.css";    /* token names as Tailwind colors, fonts, text sizes */
@import "@timskp/timui/styles/index.css";       /* token values + base styles */
@source "../../node_modules/@timskp/timui/src"; /* lets Tailwind see the classes inside the components */
```

```astro
---
import Button from '@timskp/timui/components/Button.astro'
---
<Button href="/start">Get started</Button>
```

Styles (`@timskp/timui/styles/...`):

| File | What |
| --- | --- |
| `tokens.css` | Color, font, type-size, motion variables. Dark by default, `html[data-theme="light"]` for light. |
| `base.css` | Element defaults, transitions, view transitions, the `.frame` / `.tick-card` corner-marked panel, the FAQ panel. |
| `index.css` | `tokens.css` + `base.css`. |
| `tailwind.css` | Tailwind v4 `@theme` block generated from the tokens (`bg-card`, `text-fg-muted`, `text-label`, ...). |
| `fonts.css` | Optional `@font-face` rules for `/fonts/*.woff2`. |

Components (`@timskp/timui/components/...`): `Button`, `IconButton`, `Badge`, `Card`, `Header`, `TabBar`, `NavLink`, `Breadcrumb`, `BrandMark`, `Footer`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `RadioGroup`, `Switch`, `SearchInput`, `FileInput`, `Slider`, `Alert`, `Progress`, `Disclosure`, `Tooltip`, `Modal`, `Faq`, `CopyBlock`, `ThemeToggle`, `Icon`. Props are plain strings: pass translated labels from the site.

**Header** is a base bar, not a fixed design: each site fills the `start`, `logo`, default (nav) and `actions` slots, and picks `fixed`, `bordered` and `nav="start|center|end"`. **Footer** takes `columns`, `socials`, `legal`, `mark` (big metallic logo) and slots (`brand`, `top`, `legal`), so the same footer fits every site.

**Rules:** colors, fonts and text sizes come from tokens only (no hex, no `text-[11px]`). Page left/right padding is the `--gutter` token (`px-gutter`). Add a token first, run `npm run build:tailwind`, then use it.

### Forms

Never use a bare `<input>`, `<select>` or `<textarea>`: use `Input`, `Textarea`, `Select`, `Checkbox`, `Radio` / `RadioGroup`. Each takes `name`, `label`, `hint`, `error`, `required`; `Select` takes `options={[{ value, label }]}` and fires `change` on its hidden input (`form.elements.cat`), so forms and `FormData` work as usual. Errors are shown with `error="..."` and announced to screen readers.

### Fonts

Nippo and Switzer files are **not** in this repo (licensing). Each site serves its own copy (or timskp.com/lib/fonts) and either imports `fonts.css` (expects `/fonts/...`) or declares its own `@font-face`.

### Theme without a flash

Put this in `<head>` before the CSS (change the key if you set `storageKey` on `ThemeToggle`):

```html
<script is:inline>
  try {
    var t = localStorage.getItem('timskp-theme')
    if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    document.documentElement.dataset.theme = t
  } catch {}
</script>
```

## Releasing

1. Change tokens or components. If you touched `:root` in `tokens.css`, run `npm run build:tailwind`.
2. Update `CHANGELOG.md`, bump `version` in `package.json`, commit.
3. `git tag vX.Y.Z && git push --follow-tags`.
4. In each site: change the tag in `package.json`, `npm install`, deploy. Renovate can open these PRs.

Try a change locally before tagging: `npm link` in this repo, then `npm link @timskp/timui` in the site.

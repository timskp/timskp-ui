# @timskp/ui

Shared design system for the timskp ecosystem (timlib, timtools, timsuite): CSS tokens, base styles and Astro components.

Token names mirror the Figma variables (`color/bg` is `--color-bg`). Figma is the reference; change it there first, then here.

## Install

```json
"@timskp/ui": "github:luidicardoso/timskp-ui#v0.1.0"
```

The repo is private, so the Cloudflare build needs a GitHub token that can read it
(a fine-grained token with read-only "Contents" access, configured as a Git credential or build variable).

## Use

```astro
---
import '@timskp/ui/styles/index.css'      // tokens + base
import Button from '@timskp/ui/components/Button.astro'
---
<Button href="/start">Get started</Button>
```

Styles (`@timskp/ui/styles/...`):

| File | What |
| --- | --- |
| `tokens.css` | Color, font, spacing, type, motion variables. Dark by default, `html[data-theme="light"]` for light. |
| `base.css` | Element defaults, transitions, view transitions, the `.frame` / `.tick-card` corner-marked panel. |
| `index.css` | `tokens.css` + `base.css`. |
| `tailwind.css` | Tailwind v4 `@theme` block generated from the tokens (`bg-card`, `text-fg-muted`, ...). Import after `tailwindcss`. |
| `fonts.css` | Optional `@font-face` rules for `/fonts/*.woff2`. |

Components (`@timskp/ui/components/...`): `Button`, `Badge`, `Card`, `Header`, `Footer`, `Faq`, `CopyBlock`, `ThemeToggle`, `Icon`. Components use plain scoped CSS over the variables, so they work with or without Tailwind. Props are plain strings: pass translated labels from the site.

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

Try a change locally before tagging: `npm link` in this repo, then `npm link @timskp/ui` in the site.

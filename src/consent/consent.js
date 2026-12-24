// timskp cookie consent: banner + preferences dialog, in a shadow root styled with timui tokens.
// Storage key, consent shape, Google Consent Mode calls and the public hooks are unchanged:
//   localStorage 'timskp-consent', window.timskpConsent, 'timskp:consent' event,
//   window.timskpOpenCookiePreferences(), any element with [data-open-cookie-prefs].
const STORAGE_KEY = 'timskp-consent'
const CONSENT_VERSION = 1
const HOST_ID = 'timskp-consent-host'

if (!window.__timskpConsentLoaded) {
  window.__timskpConsentLoaded = true

  const COPY = {
    en: {
      title: 'Cookies',
      text: 'We use essential cookies to run the site and optional ones to remember preferences and measure performance.',
      privacy: 'Privacy Policy',
      privacyHref: '/privacy-policy',
      acceptAll: 'Accept all',
      reject: 'Reject all',
      preferences: 'Preferences',
      save: 'Save choices',
      close: 'Close',
      modalTitle: 'Cookie preferences',
      modalIntro: 'Choose what you allow. Essential cookies always stay on: security, language, theme and your choice.',
      alwaysOn: 'Always on',
      categories: [
        { key: 'necessary', title: 'Essential', description: 'Security, language, theme and saving this choice.', locked: true },
        { key: 'preferences', title: 'Preferences', description: 'Remembers optional interface settings.' },
        { key: 'analytics', title: 'Analytics', description: 'Anonymous usage data to improve speed and content.' },
        { key: 'marketing', title: 'Marketing', description: 'Measures campaigns and shows relevant ads.' },
      ],
    },
    pt: {
      title: 'Cookies',
      text: 'Usamos cookies essenciais para o site funcionar e opcionais para lembrar preferências e medir desempenho.',
      privacy: 'Política de Privacidade',
      privacyHref: '/pt/privacy-policy',
      acceptAll: 'Aceitar todos',
      reject: 'Recusar todos',
      preferences: 'Preferências',
      save: 'Salvar escolhas',
      close: 'Fechar',
      modalTitle: 'Preferências de cookies',
      modalIntro: 'Escolha o que permitir. Os essenciais ficam sempre ativos: segurança, idioma, tema e sua escolha.',
      alwaysOn: 'Sempre ativo',
      categories: [
        { key: 'necessary', title: 'Essenciais', description: 'Segurança, idioma, tema e guardar esta escolha.', locked: true },
        { key: 'preferences', title: 'Preferências', description: 'Lembra ajustes opcionais da interface.' },
        { key: 'analytics', title: 'Estatísticas', description: 'Dados de uso anônimos para melhorar velocidade e conteúdo.' },
        { key: 'marketing', title: 'Marketing', description: 'Mede campanhas e mostra anúncios relevantes.' },
      ],
    },
    es: {
      title: 'Cookies',
      text: 'Usamos cookies esenciales para que el sitio funcione y opcionales para recordar preferencias y medir el rendimiento.',
      privacy: 'Política de Privacidad',
      privacyHref: '/es/privacy-policy',
      acceptAll: 'Aceptar todas',
      reject: 'Rechazar todas',
      preferences: 'Preferencias',
      save: 'Guardar',
      close: 'Cerrar',
      modalTitle: 'Preferencias de cookies',
      modalIntro: 'Elige qué permitir. Las esenciales siempre están activas: seguridad, idioma, tema y tu elección.',
      alwaysOn: 'Siempre activa',
      categories: [
        { key: 'necessary', title: 'Esenciales', description: 'Seguridad, idioma, tema y guardar esta elección.', locked: true },
        { key: 'preferences', title: 'Preferencias', description: 'Recuerda ajustes opcionales de la interfaz.' },
        { key: 'analytics', title: 'Estadísticas', description: 'Datos de uso anónimos para mejorar velocidad y contenido.' },
        { key: 'marketing', title: 'Marketing', description: 'Mide campañas y muestra anuncios relevantes.' },
      ],
    },
  }

  const getLocale = () => {
    const lang = (document.documentElement.lang || '').toLowerCase()
    return lang.startsWith('pt') ? 'pt' : lang.startsWith('es') ? 'es' : 'en'
  }

  const createConsent = (preferences, analytics, marketing) => ({
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    necessary: true,
    preferences: Boolean(preferences),
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
  })

  const readSavedConsent = () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return null
      const p = JSON.parse(raw)
      if (!p || typeof p !== 'object' || p.version !== CONSENT_VERSION) return null
      return {
        version: CONSENT_VERSION,
        updatedAt: typeof p.updatedAt === 'string' ? p.updatedAt : new Date().toISOString(),
        necessary: true,
        preferences: Boolean(p.preferences),
        analytics: Boolean(p.analytics),
        marketing: Boolean(p.marketing),
      }
    } catch {
      return null
    }
  }

  const writeConsent = (consent) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent))
    } catch {
      // private mode or quota: ignore
    }
  }

  const hasDefaultConsentInDataLayer = () =>
    Array.isArray(window.dataLayer) && window.dataLayer.some((e) => e && e[0] === 'consent' && e[1] === 'default')

  const ensureGtag = () => {
    if (typeof window.gtag !== 'function') {
      window.dataLayer = window.dataLayer || []
      window.gtag = function gtag() {
        window.dataLayer.push(arguments)
      }
    }
  }

  const mapConsentMode = (c) => ({
    security_storage: 'granted',
    functionality_storage: c && c.preferences ? 'granted' : 'denied',
    personalization_storage: c && c.preferences ? 'granted' : 'denied',
    analytics_storage: c && c.analytics ? 'granted' : 'denied',
    ad_storage: c && c.marketing ? 'granted' : 'denied',
    ad_user_data: c && c.marketing ? 'granted' : 'denied',
    ad_personalization: c && c.marketing ? 'granted' : 'denied',
  })

  const DENIED_DEFAULT = {
    security_storage: 'granted',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  }

  const applyConsentMode = (consent) => {
    ensureGtag()
    if (!hasDefaultConsentInDataLayer()) window.gtag('consent', 'default', DENIED_DEFAULT)
    window.gtag('consent', 'update', mapConsentMode(consent))
  }

  const emitConsent = (consent) => {
    window.timskpConsent = consent
    window.dispatchEvent(new CustomEvent('timskp:consent', { detail: consent }))
  }

  // Colors, fonts and motion come from the page's timui tokens (custom properties pass through the
  // shadow root); the fallbacks are the dark theme so it still looks right without them.
  const STYLES = `
    :host {
      all: initial;
      --bg: var(--color-bg, #0a0a0a);
      --card: var(--color-card, #101010);
      --surface: var(--color-surface, #0e0e0e);
      --border: var(--color-border, #1c1c1c);
      --border-strong: var(--color-border-strong, #2e2e2e);
      --fg: var(--color-fg, #fafafa);
      --fg-body: var(--color-fg-body, #d4d4d4);
      --fg-muted: var(--color-fg-muted, #a3a3a3);
      --primary: var(--color-primary, #00663c);
      --primary-hover: var(--color-primary-hover, #00804c);
      --primary-fg: var(--color-primary-fg, #f5fffb);
      --accent: var(--color-accent, #00cc77);
      --scrim: var(--color-scrim, rgba(0, 0, 0, 0.8));
      --glow: var(--shadow-glow, 0 0 22px -4px rgba(0, 204, 119, 0.55));
      --ease: var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
      --dur: var(--duration-base, 220ms);
      --dur-slow: var(--duration-slow, 280ms);
      font-family: var(--font-sans, system-ui, -apple-system, 'Segoe UI', sans-serif);
      color: var(--fg);
    }
    *, *::before, *::after { box-sizing: border-box; border-radius: 0; }
    [hidden] { display: none !important; }

    /* Enter and exit: opacity + a short rise, driven by [data-open]. */
    .banner, .scrim, .panel {
      opacity: 0;
      transition: opacity var(--dur) ease, transform var(--dur-slow) var(--ease);
    }
    .banner { transform: translateY(14px); }
    .panel { transform: translateY(10px) scale(0.985); }
    [data-open='true'].banner, [data-open='true'] .panel { transform: none; }
    [data-open='true'].banner, [data-open='true'].scrim, [data-open='true'] .panel { opacity: 1; }

    .banner {
      position: fixed;
      left: 16px;
      bottom: calc(16px + var(--tab-bar-space, 0px));
      z-index: 2147483000;
      width: min(440px, calc(100vw - 32px));
      background: var(--card);
      border: 1px solid var(--border-strong);
      box-shadow: 0 18px 48px rgba(0, 0, 0, 0.45);
      padding: 18px 20px 20px;
    }
    .title {
      margin: 0 0 8px;
      font-family: var(--font-mono, ui-monospace, monospace);
      font-size: 0.6875rem;
      font-weight: 500;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--accent);
    }
    .text { margin: 0 0 16px; font-size: 0.8125rem; line-height: 1.55; color: var(--fg-body); }
    .text a { color: var(--fg); text-underline-offset: 3px; transition: color var(--dur) ease; }
    .text a:hover { color: var(--accent); }

    .actions { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 8px; }
    .btn {
      appearance: none;
      position: relative;
      height: 2.25rem;
      padding: 0 1rem;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--fg);
      font: 600 0.6875rem/1 var(--font-sans, system-ui, sans-serif);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      cursor: pointer;
      transition: background-color var(--dur) var(--ease), border-color var(--dur) var(--ease), color var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
    }
    .btn:hover { border-color: var(--accent); color: var(--accent); }
    .btn:focus-visible, .close:focus-visible, .switch input:focus-visible + .track { outline: none; border-color: var(--accent); box-shadow: var(--glow); }
    .btn-primary { background: var(--primary); border-color: var(--primary); color: var(--primary-fg); }
    .btn-primary:hover { background: var(--primary-hover); border-color: var(--accent); color: var(--primary-fg); box-shadow: var(--glow); }
    .btn-ghost { background: transparent; border-color: transparent; color: var(--fg-muted); }
    .btn-ghost:hover { border-color: transparent; color: var(--fg); }

    .scrim {
      position: fixed;
      inset: 0;
      z-index: 2147483001;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: var(--scrim);
    }
    .panel {
      width: min(540px, 100%);
      max-height: calc(100vh - 32px);
      display: flex;
      flex-direction: column;
      background: var(--card);
      border: 1px solid var(--border-strong);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
    }
    .head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 20px; border-bottom: 1px solid var(--border); }
    .head h2 { margin: 0; font-size: 0.9375rem; font-weight: 600; color: var(--fg); }
    .close {
      appearance: none;
      width: 2rem;
      height: 2rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--fg-muted);
      cursor: pointer;
      transition: border-color var(--dur) ease, color var(--dur) ease;
    }
    .close:hover { border-color: var(--accent); color: var(--fg); }
    .body { overflow-y: auto; padding: 16px 20px 4px; scrollbar-width: thin; scrollbar-color: var(--border-strong) transparent; }
    .intro { margin: 0 0 8px; font-size: 0.8125rem; line-height: 1.55; color: var(--fg-body); }
    .item { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--border); }
    .item:last-child { border-bottom: 0; }
    .item h3 { margin: 0 0 3px; font-size: 0.8125rem; font-weight: 600; color: var(--fg); }
    .item p { margin: 0; font-size: 0.75rem; line-height: 1.5; color: var(--fg-muted); }
    .always { flex-shrink: 0; font-family: var(--font-mono, ui-monospace, monospace); font-size: 0.625rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); padding-top: 2px; }

    .switch { position: relative; flex-shrink: 0; width: 2.25rem; height: 1.25rem; cursor: pointer; }
    .switch input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
    .track {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: var(--bg);
      border: 1px solid var(--border-strong);
      transition: background-color var(--dur) var(--ease), border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
    }
    .track::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 2px;
      width: 0.875rem;
      height: 0.875rem;
      background: var(--fg-muted);
      transition: transform var(--dur-slow) var(--ease), background-color var(--dur) var(--ease);
    }
    .switch:hover .track { border-color: var(--fg-muted); }
    .switch input:checked + .track { background: var(--primary); border-color: var(--primary); }
    .switch input:checked + .track::after { transform: translateX(1rem); background: var(--primary-fg); }

    .foot { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 8px; padding: 16px 20px; border-top: 1px solid var(--border); background: var(--surface); }

    @media (max-width: 520px) {
      .banner { left: 12px; right: 12px; bottom: calc(12px + var(--tab-bar-space, 0px)); width: auto; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition: none !important; animation: none !important; }
    }
  `

  const FOCUSABLE = 'button, a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
  const X_ICON =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'

  // A site can replace any text: window.timskpConsentCopy = { pt: { title, text, ..., categories: { analytics: { title, description } } } }.
  // Missing or empty values keep the default.
  const getCopy = () => {
    const lang = getLocale()
    const custom = window.timskpConsentCopy?.[lang] ?? {}
    const esc = (v) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
    const pick = (value, fallback) => (typeof value === 'string' && value.trim() ? esc(value) : fallback)
    const merged = Object.fromEntries(
      Object.entries(COPY[lang]).map(([key, value]) => [key, typeof value === 'string' ? pick(custom[key], value) : value]),
    )
    merged.categories = COPY[lang].categories.map((c) => ({
      ...c,
      title: pick(custom.categories?.[c.key]?.title, c.title),
      description: pick(custom.categories?.[c.key]?.description, c.description),
    }))
    return merged
  }

  let currentConsent = readSavedConsent()

  const buildUI = (initialConsent) => {
    const t = getCopy()
    const host = document.createElement('div')
    host.id = HOST_ID
    const shadow = host.attachShadow({ mode: 'open' })
    const style = document.createElement('style')
    style.textContent = STYLES
    shadow.appendChild(style)

    const banner = document.createElement('section')
    banner.className = 'banner'
    banner.setAttribute('role', 'region')
    banner.setAttribute('aria-label', t.title)
    banner.hidden = true
    banner.innerHTML = `
      <h2 class="title">${t.title}</h2>
      <p class="text">${t.text} <a href="${t.privacyHref}">${t.privacy}</a>.</p>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-action="accept-all">${t.acceptAll}</button>
        <button type="button" class="btn" data-action="reject-all">${t.reject}</button>
        <button type="button" class="btn btn-ghost" data-action="open-prefs">${t.preferences}</button>
      </div>`

    const items = t.categories
      .map((c) => {
        const control = c.locked
          ? `<span class="always">${t.alwaysOn}</span>`
          : `<label class="switch"><input type="checkbox" role="switch" data-category="${c.key}" aria-label="${c.title}" /><span class="track"></span></label>`
        return `<div class="item"><div><h3>${c.title}</h3><p>${c.description}</p></div>${control}</div>`
      })
      .join('')

    const scrim = document.createElement('div')
    scrim.className = 'scrim'
    scrim.hidden = true
    scrim.innerHTML = `
      <div class="panel" role="dialog" aria-modal="true" aria-labelledby="tc-title">
        <div class="head">
          <h2 id="tc-title">${t.modalTitle}</h2>
          <button type="button" class="close" data-action="close-modal" aria-label="${t.close}">${X_ICON}</button>
        </div>
        <div class="body"><p class="intro">${t.modalIntro}</p>${items}</div>
        <div class="foot">
          <button type="button" class="btn btn-primary" data-action="accept-all">${t.acceptAll}</button>
          <button type="button" class="btn" data-action="reject-all">${t.reject}</button>
          <button type="button" class="btn btn-ghost" data-action="save-choices">${t.save}</button>
        </div>
      </div>`

    shadow.append(banner, scrim)

    // Show/hide with a transition in both directions; [hidden] is removed first so it can animate in.
    const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const show = (el) => {
      clearTimeout(el._t)
      el.hidden = false
      void el.offsetWidth
      requestAnimationFrame(() => el.setAttribute('data-open', 'true'))
    }
    const hide = (el) => {
      el.setAttribute('data-open', 'false')
      clearTimeout(el._t)
      el._t = setTimeout(() => (el.hidden = true), reduce() ? 0 : 320)
    }

    const toggle = (key) => scrim.querySelector(`input[data-category="${key}"]`)
    const sync = (c) => {
      const s = c || { preferences: false, analytics: false, marketing: false }
      ;['preferences', 'analytics', 'marketing'].forEach((k) => {
        const i = toggle(k)
        if (i) i.checked = Boolean(s[k])
      })
    }

    let lastFocus = null
    const openModal = () => {
      lastFocus = document.activeElement
      sync(currentConsent)
      show(scrim)
      setTimeout(() => shadow.querySelector('.panel .btn-primary')?.focus(), 30)
    }
    const closeModal = () => {
      if (scrim.hidden) return
      hide(scrim)
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus()
    }
    const persist = (consent) => {
      currentConsent = consent
      writeConsent(consent)
      applyConsentMode(consent)
      emitConsent(consent)
      hide(banner)
      closeModal()
    }

    const act = (a) => {
      if (a === 'open-prefs') openModal()
      else if (a === 'close-modal') closeModal()
      else if (a === 'accept-all') persist(createConsent(true, true, true))
      else if (a === 'reject-all') persist(createConsent(false, false, false))
      else if (a === 'save-choices')
        persist(createConsent(Boolean(toggle('preferences')?.checked), Boolean(toggle('analytics')?.checked), Boolean(toggle('marketing')?.checked)))
    }

    shadow.addEventListener('click', (e) => {
      if (e.target === scrim) return closeModal()
      const b = e.target.closest ? e.target.closest('[data-action]') : null
      if (b) act(b.getAttribute('data-action'))
    })

    // Escape closes the dialog; Tab stays inside it while open.
    document.addEventListener('keydown', (e) => {
      if (scrim.hidden) return
      if (e.key === 'Escape') {
        e.preventDefault()
        return closeModal()
      }
      if (e.key !== 'Tab') return
      const els = [...shadow.querySelectorAll('.panel ' + FOCUSABLE.split(', ').join(', .panel '))].filter((n) => !n.disabled)
      if (!els.length) return
      const first = els[0]
      const last = els[els.length - 1]
      const active = shadow.activeElement
      if (e.shiftKey && (active === first || !active)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    })

    const mount = () => {
      if (!document.getElementById(HOST_ID)) document.body.appendChild(host)
      // Read again: a page rendered ahead may be shown after the choice was already made.
      if (!initialConsent && !readSavedConsent()) setTimeout(() => show(banner), 400)
    }
    // A page rendered ahead (speculation rules) only mounts once it is really shown.
    if (document.prerendering) document.addEventListener('prerenderingchange', mount, { once: true })
    else if (document.body) mount()
    else document.addEventListener('DOMContentLoaded', mount, { once: true })

    window.timskpOpenCookiePreferences = openModal
  }

  if (currentConsent) {
    applyConsentMode(currentConsent)
    emitConsent(currentConsent)
  } else {
    window.timskpConsent = null
    ensureGtag()
    if (!hasDefaultConsentInDataLayer()) window.gtag('consent', 'default', DENIED_DEFAULT)
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target && e.target.closest ? e.target.closest('[data-open-cookie-prefs]') : null
    if (!trigger) return
    e.preventDefault()
    if (typeof window.timskpOpenCookiePreferences === 'function') window.timskpOpenCookiePreferences()
  })

  buildUI(currentConsent)
}

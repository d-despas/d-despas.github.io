export const LANGS = ['fr', 'en', 'de'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'en'

export const LANG_NAMES: Record<Lang, { flag: string; label: string }> = {
  fr: { flag: '🇫🇷', label: 'Français' },
  en: { flag: '🇬🇧', label: 'English' },
  de: { flag: '🇩🇪', label: 'Deutsch' },
}

export function isLang(value: string | null | undefined): value is Lang {
  return !!value && (LANGS as readonly string[]).includes(value)
}

const STORAGE_KEY = 'preferred-lang'

export function savedLang(): Lang | null {
  const value = localStorage.getItem(STORAGE_KEY)
  return isLang(value) ? value : null
}

export function rememberLang(lang: Lang) {
  localStorage.setItem(STORAGE_KEY, lang)
}

/** Resolve the language to open the site in: remembered choice > browser language > default */
export function detectLang(): Lang {
  return savedLang() ?? fromNavigator() ?? DEFAULT_LANG
}

function fromNavigator(): Lang | null {
  for (const candidate of navigator.languages ?? [navigator.language]) {
    const base = candidate.split('-')[0].toLowerCase()
    if (isLang(base)) return base
  }
  return null
}

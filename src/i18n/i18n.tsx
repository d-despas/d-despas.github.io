import { createContext, useContext } from 'react'
import strings from './strings.json'
import type { Lang } from './langs'

export const LangContext = createContext<Lang>('fr')

/** UI string lookup for a given language: t(lang, 'nav.cv') */
export function t(lang: Lang, key: string): string {
  const entry = key.split('.').reduce<unknown>((node, part) =>
    node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined, strings)
  if (entry && typeof entry === 'object') {
    const value = (entry as Record<string, string>)[lang]
    if (value) return value
  }
  return key
}

export function useT(): (key: string) => string {
  const lang = useContext(LangContext)
  return key => t(lang, key)
}

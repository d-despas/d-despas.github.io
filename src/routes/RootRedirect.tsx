import { Navigate } from 'react-router'
import { detectLang, rememberLang } from '../i18n/langs'

/**
 * Redirects unprefixed URLs (/ or anything without a known /xx prefix) to the
 * remembered or browser-detected language root.
 */
export function RootRedirect() {
  const lang = detectLang()
  rememberLang(lang)
  return <Navigate to={`/${lang}`} replace />
}

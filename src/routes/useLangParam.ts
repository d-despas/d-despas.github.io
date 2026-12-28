import { useParams } from 'react-router'
import { detectLang, isLang, type Lang } from '../i18n/langs'

/** The active language inside the guarded routes. */
export function useLangParam(): Lang {
  const { lang } = useParams()
  return isLang(lang) ? lang : detectLang()
}

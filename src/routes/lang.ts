import { detectLang, isLang, rememberLang, type Lang } from '../i18n/langs'

/** Active language from the URL prefix; falls back to detection. */
export function langFromPath(pathname: string): Lang {
  const match = pathname.match(/^\/([a-z]{2})(\/|$)/)
  const fromUrl = match?.[1]
  if (isLang(fromUrl)) {
    rememberLang(fromUrl)
    return fromUrl
  }
  return detectLang()
}

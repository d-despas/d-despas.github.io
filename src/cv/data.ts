export interface CvEntry {
  period: string
  title: string
  details: string[]
}

export interface CvGroup {
  subtitle: string | null
  items: CvEntry[]
}

export interface CvPublication {
  text: string
  link?: string
}

export interface CvMiscLine {
  label: string
  text: string
}

export interface CvSection {
  id: string
  title: string
  /** Bootstrap text color variant used for the period badge */
  variant?: string
  items?: CvEntry[]
  groups?: CvGroup[]
  paragraphs?: CvPublication[]
  lines?: CvMiscLine[]
}

export interface Cv {
  sections: CvSection[]
}

import type { Lang } from '../i18n/langs'

export async function loadCv(lang: Lang): Promise<Cv> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/cv.${lang}.json`)
  if (!response.ok) throw new Error(`Failed to load CV: ${response.status}`)
  return response.json()
}

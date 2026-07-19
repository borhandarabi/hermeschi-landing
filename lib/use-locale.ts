'use client'

import { useEffect, useState } from 'react'
import {
  getLocale,
  setLocale,
  getDir,
  t as translate,
  type LocaleId,
  type TranslationKey,
} from '@/lib/i18n'

export function useLocale() {
  const [locale, setLocaleState] = useState<LocaleId>(getLocale())

  useEffect(() => {
    const handleChange = (e: Event) => {
      const detail = (e as CustomEvent<LocaleId>).detail
      if (detail) setLocaleState(detail)
    }
    window.addEventListener('locale-change', handleChange)
    return () => window.removeEventListener('locale-change', handleChange)
  }, [])

  const changeLocale = (id: LocaleId) => {
    setLocale(id)
    setLocaleState(id)
  }

  const dir = getDir(locale)
  const isRtl = dir === 'rtl'

  return { locale, dir, isRtl, setLocale: changeLocale, t: translate }
}

export { type LocaleId, type TranslationKey }

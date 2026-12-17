'use client'

import { useEffect, useState } from 'react'
import { languages, type LanguageCode } from '@/src/i18n/translations'

export function useLanguage() {
  const [language, setLanguage] = useState<LanguageCode>('ru')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang')
      const found = languages.find((item) => item.code === saved)
      if (found) setLanguage(found.code)
    } catch {}
  }, [])

  useEffect(() => { document.documentElement.lang = language }, [language])

  function change(value: LanguageCode) {
    setLanguage(value)
    try { localStorage.setItem('lang', value) } catch {}
  }

  return [language, change] as const
}

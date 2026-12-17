'use client'

import { useEffect, useState } from 'react'
import { Footer } from '@/src/components/Footer'
import { HeroSection } from '@/src/components/HeroSection'
import { Navbar } from '@/src/components/Navbar'
import { OwnerCard } from '@/src/components/OwnerCard'
import { WhitelistSection } from '@/src/components/WhitelistSection'
import { translations, type LanguageCode } from '@/src/i18n/translations'

export default function Page() {
  const [language, setLanguage] = useState<LanguageCode>('en')
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  return <main id="top" className="site-shell"><div className="page-frame"><Navbar language={language} onLanguageChange={setLanguage} t={t} /><HeroSection t={t} /><OwnerCard t={t} /><WhitelistSection t={t} /><Footer t={t} /></div></main>
}

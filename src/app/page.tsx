'use client'

import { CursorTrail } from '@/components/CursorTrail'
import { Footer } from '@/src/components/Footer'
import { HeroSection } from '@/src/components/HeroSection'
import { Navbar } from '@/src/components/Navbar'
import { OwnerCard } from '@/src/components/OwnerCard'
import { WhitelistSection } from '@/src/components/WhitelistSection'
import { translations } from '@/src/i18n/translations'
import { useLanguage } from '@/src/i18n/useLanguage'

export default function Page() {
  const [language, setLanguage] = useLanguage()
  const t = translations[language]

  return (
    <main id="top" className="site-shell">
      <CursorTrail />
      <div className="page-frame">
        <Navbar language={language} onLanguageChange={setLanguage} t={t} />
        <HeroSection t={t} />
        <OwnerCard t={t} />
        <WhitelistSection t={t} />
        <Footer t={t} />
      </div>
    </main>
  )
}

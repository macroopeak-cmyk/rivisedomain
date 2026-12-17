'use client'

import { MotionConfig } from 'framer-motion'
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

  // блик на стеклянных карточках следует за курсором
  useEffect(() => {
    function moveGlare(event: PointerEvent) {
      const card = (event.target as Element).closest<HTMLElement>('.server-panel, .owner-portrait, .template-card, .step-item, .owner-links > a, .whitelist-cta')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }
    document.addEventListener('pointermove', moveGlare)
    return () => document.removeEventListener('pointermove', moveGlare)
  }, [])

  return <MotionConfig reducedMotion="user"><main id="top" className="site-shell"><div className="page-frame"><Navbar language={language} onLanguageChange={setLanguage} t={t} /><HeroSection t={t} /><OwnerCard t={t} /><WhitelistSection t={t} /><Footer t={t} /></div></main></MotionConfig>
}

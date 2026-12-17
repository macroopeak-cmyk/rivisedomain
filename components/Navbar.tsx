'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { LanguageSwitcher } from '@/src/components/LanguageSwitcher'
import type { LanguageCode, TranslationSet } from '@/src/i18n/translations'
import { site } from '@/src/config/site'

export function Navbar({ language, onLanguageChange, t }: { language: LanguageCode; onLanguageChange: (value: LanguageCode) => void; t: TranslationSet }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [{ href: '/join', label: language === 'ru' ? 'Как зайти' : 'How to join' }, { href: '/#server', label: t.navServer }, { href: '/#owner', label: t.navOwner }, { href: '/#smp-apply', label: t.navWhitelist }]
  return <motion.header className="site-header" initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
    <a href="/#top" className="brand" aria-label="Rivise home"><span className="brand-mark">R</span><span>rivise<span className="brand-period">.</span></span></a>
    <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`} aria-label="Main navigation">
      {links.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
      <a className="mobile-discord" href={site.discordInvite} target="_blank" rel="noreferrer">{t.joinDiscord}<ArrowUpRight size={15} /></a>
    </nav>
    <div className="header-actions"><LanguageSwitcher value={language} onChange={onLanguageChange} /><a className="header-discord" href={site.discordInvite} target="_blank" rel="noreferrer">{t.joinDiscord}<ArrowUpRight size={15} /></a></div>
    <button className="mobile-menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((current) => !current)} type="button">{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
  </motion.header>
}

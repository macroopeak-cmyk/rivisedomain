'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, Copy, Globe2, Radio, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { site } from '@/src/config/site'
import type { TranslationSet } from '@/src/i18n/translations'

export function HeroSection({ t }: { t: TranslationSet }) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  async function copyIp() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(site.serverIp)
      } else {
        throw new Error('Clipboard API unavailable')
      }
      setCopied(true)
      setCopyError(false)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = site.serverIp
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        const didCopy = document.execCommand('copy')
        textarea.remove()
        if (!didCopy) throw new Error('Copy command failed')
        setCopied(true)
        setCopyError(false)
        window.setTimeout(() => setCopied(false), 2200)
      } catch {
        setCopyError(true)
        window.setTimeout(() => setCopyError(false), 3500)
      }
    }
  }
  return <section id="server" className="hero-section">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-content">
      <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}><span className="eyebrow-dot" />{t.eyebrow}</motion.div>
      <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.2 }} className="hero-title">{t.heroLineOne}<br /><span>{t.heroLineTwo}</span></motion.h1>
      <motion.p className="hero-description" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.34 }}>{t.heroDescription}</motion.p>
      <motion.div className="hero-cta-row" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48 }}>
        <a className="button-primary" href={site.discordInvite} target="_blank" rel="noreferrer">{t.exploreServer}<ArrowUpRight size={16} /></a>
        <a className="button-text" href="#smp-apply">{t.navWhitelist}<ArrowDown size={15} /></a>
      </motion.div>
    </div>
    <motion.div className="server-panel" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.36 }}>
      <div className="panel-topline"><span className="panel-label">{t.serverAddress}</span><span className="online-indicator"><span />{t.onlineLabel}</span></div>
      <button className="ip-copy-row" type="button" onClick={copyIp} aria-label={`${t.copyIp}: ${site.serverIp}`}><span className="ip-value">{site.serverIp}</span><span className="copy-icon">{copied ? <Check size={17} /> : <Copy size={16} />}</span></button>
      {(copied || copyError) && <p className={`ip-copy-feedback ${copyError ? 'is-error' : ''}`} role="status" aria-live="polite">{copied ? t.copied : t.copyError}</p>}
      <div className="panel-divider" />
      <div className="server-meta"><div><span className="meta-label">{t.supportedVersions}</span><span className="meta-value"><Globe2 size={14} />{site.versions}</span></div><div className="tier-badge"><span className="tier-icon"><Sparkles size={15} /></span><span><span className="meta-label">{t.mctiersLabel}</span><strong>{site.mctiers}</strong></span></div></div>
      <div className="panel-footer"><Radio size={13} /><span>JAVA EDITION</span><span className="panel-footer-dot" /><span>MINECRAFT SMP</span></div>
    </motion.div>
    <div className="hero-bottom-note"><span>01 / 03</span><span className="bottom-line" /><span>RIVISE&apos;S DOMAIN</span></div>
  </section>
}

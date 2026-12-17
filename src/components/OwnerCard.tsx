'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, AtSign, Crown, MessageCircle } from 'lucide-react'
import { site } from '@/src/config/site'
import type { TranslationSet } from '@/src/i18n/translations'

export function OwnerCard({ t }: { t: TranslationSet }) {
  return <section id="owner" className="owner-section section-wrap">
    <motion.div className="owner-portrait" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65 }}>
      <div className="portrait-top"><span>R / 01</span><span className="portrait-status"><span /> ONLINE</span></div>
      <div className="portrait-emblem" aria-hidden="true"><span>R</span><div className="emblem-orbit orbit-one" /><div className="emblem-orbit orbit-two" /></div>
      <div className="portrait-caption"><span>COMMUNITY FOUNDER</span><span>EST. WITH INTENTION</span></div>
    </motion.div>
    <motion.div className="owner-copy" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.08 }}>
      <span className="section-kicker"><Crown size={14} />{t.ownerKicker}</span>
      <h2 className="section-title">{t.ownerTitle.split('\n').map((line, index) => <span key={line}>{line}{index === 0 && <br />}</span>)}</h2>
      <p className="owner-description">{t.ownerDescription}</p>
      <div className="owner-identity"><div className="avatar-monogram">R</div><div><strong>{site.owner}</strong><span>{t.ownerRole}</span></div></div>
      <div className="owner-links"><a href={site.discordInvite} target="_blank" rel="noreferrer"><MessageCircle size={16} /><span><small>{t.discord}</small><strong>{site.discordUsername}</strong></span><ArrowUpRight size={14} /></a><a href={site.telegramUrl} target="_blank" rel="noreferrer"><AtSign size={16} /><span><small>{t.telegram}</small><strong>{site.telegramHandle}</strong></span><ArrowUpRight size={14} /></a></div>
      <span className="sr-only">{t.connectWithMe}</span>
    </motion.div>
  </section>
}

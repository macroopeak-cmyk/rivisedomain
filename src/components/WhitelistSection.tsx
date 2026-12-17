'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Check, Clipboard, Copy, MessageCircle, Send } from 'lucide-react'
import { useState } from 'react'
import { site } from '@/src/config/site'
import type { TranslationSet } from '@/src/i18n/translations'

export function WhitelistSection({ t }: { t: TranslationSet }) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const steps = [{ title: t.stepOneTitle, description: t.stepOneText, icon: MessageCircle }, { title: t.stepTwoTitle, description: t.stepTwoText, icon: Clipboard }, { title: t.stepThreeTitle, description: t.stepThreeText, icon: Send }]
  const questions = [t.question1, t.question2, t.question3, t.question4, t.question5]
  async function copyTemplate() {
    const template = questions.map((question, index) => `${index + 1}. ${question}\n   `).join('\n')
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(template)
      } else {
        throw new Error('Clipboard API unavailable')
      }
      setCopied(true)
      setCopyError(false)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = template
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
  return <section id="smp-apply" className="whitelist-section">
    <div className="section-wrap whitelist-inner">
      <motion.div className="whitelist-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
        <span className="section-kicker"><span className="kicker-square" />{t.whitelistKicker}</span><h2 className="section-title">{t.whitelistTitle}</h2><p>{t.whitelistDescription}</p>
      </motion.div>
      <div className="whitelist-content">
        <div className="steps-list">{steps.map((step, index) => { const Icon = step.icon; return <motion.div className="step-item" key={step.title} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.1 }}><span className="step-count">0{index + 1}</span><span className="step-icon"><Icon size={17} /></span><div className="step-copy"><h3>{step.title}</h3><p>{step.description}</p></div><ArrowRight size={15} className="step-arrow" /></motion.div> })}</div>
        <motion.div className="template-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.12 }}>
          <div className="template-head"><div><span className="template-label">{t.applicationTemplate}</span><span className="template-format">5 QUESTIONS · PLAIN TEXT</span></div><span className="template-chip">.TXT</span></div>
          <div className="template-questions">{questions.map((question, index) => <div key={question} className="template-question"><span>{String(index + 1).padStart(2, '0')}</span><p>{question}</p></div>)}</div>
          <button type="button" className={`template-copy ${copied ? 'is-copied' : ''}`} onClick={copyTemplate}>{copied ? <Check size={16} /> : <Copy size={15} />}{copied ? t.templateCopied : t.copyTemplate}</button>
          {(copied || copyError) && <motion.p className={`copy-feedback ${copyError ? 'is-error' : ''}`} role="status" aria-live="polite" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>{copied ? t.templateCopied : t.copyError}</motion.p>}
        </motion.div>
      </div>
      <div className="whitelist-cta"><div><span className="section-kicker"><span className="eyebrow-dot" />{t.readyToJoin}</span><p>{t.findYourPeople}</p></div><a href={site.discordInvite} target="_blank" rel="noreferrer" className="button-primary">{t.joinDiscord}<ArrowRight size={16} /></a></div>
    </div>
  </section>
}

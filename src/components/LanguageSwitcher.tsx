'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Languages } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { languages, type LanguageCode } from '@/src/i18n/translations'

export function LanguageSwitcher({ value, onChange }: { value: LanguageCode; onChange: (value: LanguageCode) => void }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const active = languages.find((language) => language.code === value) ?? languages[0]

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    function closeEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeEscape)
    }
  }, [])

  return (
    <div ref={rootRef} className="language-switcher">
      <button className="language-trigger" type="button" aria-expanded={open} aria-haspopup="listbox" aria-label={`Language: ${active.label}`} onClick={() => setOpen((current) => !current)}>
        <Languages size={15} aria-hidden="true" /><span>{active.flag}</span><span className="language-code">{active.code.toUpperCase()}</span><ChevronDown size={14} aria-hidden="true" className={open ? 'chevron-open' : ''} />
      </button>
      <AnimatePresence>
        {open && <motion.div className="language-menu" role="listbox" aria-label="Choose language" initial={{ opacity: 0, y: -7, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -5, scale: 0.98 }} transition={{ duration: 0.16 }}>
          {languages.map((language) => <button key={language.code} type="button" role="option" aria-selected={value === language.code} className="language-option" onClick={() => { onChange(language.code); setOpen(false) }}>
            <span>{language.flag}</span><span>{language.label}</span>{value === language.code && <Check size={14} aria-hidden="true" />}
          </button>)}
        </motion.div>}
      </AnimatePresence>
    </div>
  )
}

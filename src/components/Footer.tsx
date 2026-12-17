import { ArrowUpRight } from 'lucide-react'
import { site } from '@/src/config/site'
import type { TranslationSet } from '@/src/i18n/translations'

export function Footer({ t }: { t: TranslationSet }) {
  return <footer className="site-footer"><div className="section-wrap footer-inner"><a href="#top" className="brand footer-brand"><span className="brand-mark">R</span><span>rivise<span className="brand-period">.</span></span></a><p>{t.footerNote}</p><div className="footer-links"><a href={site.discordInvite} target="_blank" rel="noreferrer">Discord<ArrowUpRight size={13} /></a><a href={site.telegramUrl} target="_blank" rel="noreferrer">Telegram<ArrowUpRight size={13} /></a></div><span className="footer-copy">© {new Date().getFullYear()} RIVISE · {t.footerBuilt}</span></div></footer>
}

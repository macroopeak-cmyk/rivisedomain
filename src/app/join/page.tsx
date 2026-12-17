'use client'

import { useState } from 'react'
import { CursorTrail } from '@/src/components/CursorTrail'
import { Footer } from '@/src/components/Footer'
import { Navbar } from '@/src/components/Navbar'
import { site } from '@/src/config/site'
import { translations } from '@/src/i18n/translations'
import { useLanguage } from '@/src/i18n/useLanguage'

const text = {
  en: { title: 'How to join', intro: 'Five steps from zero to playing.', copy: 'Copy IP', copied: 'Copied', discord: 'Open Discord', steps: [
    ['Join our Discord', 'All applications go through Discord.'],
    ['Open a ticket and apply', 'Answer: Minecraft nickname; Premium or Cracked; region and age; why you want to join; do you agree to #rules and #smp-info.'],
    ['Wait for approval', 'Staff will reply in your ticket and add you to the whitelist.'],
    ['Add the server', `Open Minecraft Java ${site.versions} → Multiplayer → Add Server, then paste the address.`],
    ['Join and play', 'Select the server in the list and press Join Server.'],
  ] },
  ru: { title: 'Как зайти на сервер', intro: 'Пять шагов от нуля до игры.', copy: 'Скопировать IP', copied: 'Скопировано', discord: 'Открыть Discord', steps: [
    ['Зайди в наш Discord', 'Все заявки принимаются там.'],
    ['Открой тикет и подай заявку', 'Напиши: ник в Minecraft; лицензия или пиратка; регион и возраст; почему хочешь к нам; согласен ли с #rules и #smp-info.'],
    ['Дождись одобрения', 'Администрация ответит в тикете и добавит тебя в вайтлист.'],
    ['Добавь сервер', `Открой Minecraft Java ${site.versions} → «Сетевая игра» → «Добавить» и вставь адрес.`],
    ['Заходи и играй', 'Выбери сервер в списке и нажми «Подключиться».'],
  ] },
}

export default function JoinPage() {
  const [language, setLanguage] = useLanguage()
  const [copied, setCopied] = useState(false)
  const c = language === 'ru' ? text.ru : text.en

  async function copyIp() {
    try {
      await navigator.clipboard.writeText(site.serverIp)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return <main id="top" className="site-shell"><CursorTrail /><div className="page-frame">
    <Navbar language={language} onLanguageChange={setLanguage} t={translations[language]} />
    <section className="join">
      <h1>{c.title}</h1><p>{c.intro}</p>
      <ol>{c.steps.map(([title, body], index) => <li key={index}><div><h2>{title}</h2><p>{body}</p>
        {index === 0 && <a className="button-primary" href={site.discordInvite} target="_blank" rel="noreferrer">{c.discord}</a>}
        {index === 3 && <><p><strong>{site.serverIp}</strong></p><button type="button" className="button-primary" onClick={copyIp}>{copied ? c.copied : c.copy}</button></>}
      </div></li>)}</ol>
    </section>
    <Footer t={translations[language]} />
  </div></main>
}

import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { Snowfall } from '@/src/components/Snowfall'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-manrope' })

export const metadata: Metadata = {
  title: 'Rivise — A world worth logging into',
  description: "Join Rivise's Domain: a welcoming Minecraft SMP community built around good people, big ideas, and memorable adventures.",
  applicationName: 'Rivise',
  openGraph: { title: 'Rivise — A world worth logging into', description: "Find your place in Rivise's Domain.", type: 'website' },
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#09090b', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${manrope.variable}`}><body className="font-sans antialiased"><Snowfall />{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}

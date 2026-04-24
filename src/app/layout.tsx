import type { Metadata } from 'next'
import './globals.css'
import SessionProvider from '@/components/providers/SessionProvider'

export const metadata: Metadata = {
  title: {
    default: 'Skill Journey — Premium IT & Professional Courses',
    template: '%s | Skill Journey',
  },
  description:
    'Master in-demand tech skills with Skill Journey. Premium courses in Full-Stack Web Dev, SaaS, UI/UX, Data Analytics and more. Learn from real projects. Pay via bKash, Nagad, Rocket.',
  keywords: [
    'online courses bangladesh',
    'web development course BDT',
    'IT courses bkash',
    'programming course online',
    'skill journey',
    'fullstack course dhaka',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Skill Journey',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-text-primary antialiased" suppressHydrationWarning>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}

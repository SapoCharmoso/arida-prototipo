import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'ARIDA - Bioindústria RaaS',
  description: 'Ecossistema SaaS que conecta a demanda de P&D da Indústria à oferta de Laboratórios (ICTs)',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#003366',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}

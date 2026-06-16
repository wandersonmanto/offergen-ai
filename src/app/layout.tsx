import type { Metadata } from 'next'
import { Montserrat, Open_Sans } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['600', '700', '800'],
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  weight: ['400', '600', '700'],
})

export const metadata: Metadata = {
  title: 'OfferGen AI - Gerador de Ofertas para WhatsApp',
  description: 'Transforme links de produtos em mensagens de oferta irresistíveis para WhatsApp em segundos.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className={`${montserrat.variable} ${openSans.variable} bg-background text-on-background font-body-md min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  )
}

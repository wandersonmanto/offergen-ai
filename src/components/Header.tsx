'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()

  const navLinks = [
    { href: '/', label: 'Gerar', match: '/' },
    { href: '/history', label: 'Histórico', match: '/history' },
  ]

  return (
    <header className="bg-gradient-to-r from-secondary to-primary text-on-primary flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 shadow-md shadow-primary/20 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="material-symbols-outlined text-action-green text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            sell
          </span>
          <h1 className="font-headline-md text-headline-md md:font-display-lg md:text-display-lg-mobile text-text-on-primary tracking-tight">
            OfferGen AI
          </h1>
        </Link>
        <nav className="hidden md:flex gap-8 ml-4">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-label-md text-label-md transition-colors ${
                pathname === link.match
                  ? 'text-on-primary border-b-2 border-action-green pb-1'
                  : 'text-on-primary/70 hover:text-on-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

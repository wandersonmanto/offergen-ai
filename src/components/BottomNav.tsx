'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 md:hidden bg-surface-container-lowest border-t border-outline-variant/30 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] rounded-t-xl">
      <Link
        href="/"
        className={`flex flex-col items-center justify-center px-4 py-1 rounded-xl transition-all ${
          pathname === '/'
            ? 'bg-primary-container text-on-primary-container scale-95'
            : 'text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">add_circle</span>
        <span className="font-label-md text-label-md">Gerar</span>
      </Link>
      <Link
        href="/history"
        className={`flex flex-col items-center justify-center px-4 py-1 rounded-xl transition-all ${
          pathname === '/history'
            ? 'bg-primary-container text-on-primary-container scale-95'
            : 'text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">history</span>
        <span className="font-label-md text-label-md">Histórico</span>
      </Link>
    </nav>
  )
}

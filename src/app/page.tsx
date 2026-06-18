'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import Footer from '@/components/Footer'
import { useHistory } from '@/hooks/useHistory'
import { SUPPORTED_SITES, isShopeeShareText } from '@/lib/scrapers'

export default function HomePage() {
  const router = useRouter()
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const { history } = useHistory()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!url.trim()) {
      setError('Cole o link do produto.')
      return
    }

    const trimmed = url.trim()

    // Accept Shopee share text (not a URL)
    if (!isShopeeShareText(trimmed)) {
      try {
        new URL(trimmed)
      } catch {
        setError('URL inválida ou texto da Shopee não reconhecido. Verifique o link.')
        return
      }
    }

    router.push(`/generate?url=${encodeURIComponent(trimmed)}`)
  }

  const totalOffers = history.length

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pb-20 md:pb-0">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary to-secondary pt-12 pb-24 px-margin-mobile">
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 px-4 py-1.5 rounded-full font-label-md text-label-md mb-6 border border-white/20">
              <span className="material-symbols-outlined text-action-green text-base" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              Gerador de Ofertas para WhatsApp
            </div>
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-4 leading-tight">
              Gere Ofertas que<br />
              <span className="text-tertiary-fixed-dim">Convertem</span>
            </h2>
            <p className="font-body-lg text-white/80 mb-8 max-w-xl mx-auto">
              Cole o link de um produto e transforme em uma mensagem irresistível para WhatsApp em segundos.
            </p>

            <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md p-2 rounded-xl flex flex-col sm:flex-row gap-2 shadow-xl border border-white/20">
              <div className="flex-grow relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary/60">link</span>
                <input
                  type="text"
                  value={url}
                  onChange={e => { setUrl(e.target.value); setError('') }}
                  placeholder="Cole o link do produto ou texto de compartilhamento da Shopee..."
                  className="w-full pl-12 pr-4 py-4 rounded-lg border-none focus:ring-2 focus:ring-action-green bg-white text-on-surface font-body-md outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-action-green text-white font-button-text text-button-text px-8 py-4 rounded-lg btn-3d flex items-center justify-center gap-2 whitespace-nowrap"
              >
                GERAR OFERTA
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </button>
            </form>

            {error && (
              <p className="mt-3 text-red-300 font-body-md text-sm bg-red-900/20 rounded-lg px-4 py-2 border border-red-400/30">
                {error}
              </p>
            )}

            <p className="mt-4 font-label-md text-label-md text-white/50">
              Links diretos, curtos da Shopee (s.shopee.com.br), de afiliado (olhar.site, meli.la...) ou texto compartilhado da Shopee
            </p>
          </div>

          {/* Decorative */}
          <div className="absolute -top-10 -right-10 opacity-10">
            <span className="material-symbols-outlined text-[200px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
          </div>
          <div className="absolute -bottom-20 -left-10 opacity-10">
            <span className="material-symbols-outlined text-[150px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>sell</span>
          </div>
        </section>

        {/* Stats */}
        <section className="px-margin-mobile md:px-margin-desktop py-8 bg-surface-container-low -mt-1">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-md text-center">
            <div className="p-lg bg-white rounded-xl shadow-sm border border-outline-variant/20">
              <span className="material-symbols-outlined text-primary text-3xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>history_edu</span>
              <p className="font-headline-md text-headline-sm text-primary">{totalOffers}</p>
              <p className="font-label-md text-label-md text-on-surface-variant">Ofertas Geradas</p>
            </div>
            <div className="p-lg bg-white rounded-xl shadow-sm border border-outline-variant/20">
              <span className="material-symbols-outlined text-action-green text-3xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              <p className="font-headline-md text-headline-sm text-action-green">Rápido</p>
              <p className="font-label-md text-label-md text-on-surface-variant">Extração Automática</p>
            </div>
            <div className="hidden md:block p-lg bg-white rounded-xl shadow-sm border border-outline-variant/20">
              <span className="material-symbols-outlined text-secondary text-3xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>smartphone</span>
              <p className="font-headline-md text-headline-sm text-secondary">6</p>
              <p className="font-label-md text-label-md text-on-surface-variant">Sites Suportados</p>
            </div>
          </div>
        </section>

        {/* Recent Offers */}
        {history.length > 0 && (
          <section className="px-margin-mobile md:px-margin-desktop py-xl max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-lg">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface">Ofertas Recentes</h3>
                <p className="font-body-md text-on-surface-variant">Seu histórico de ofertas geradas</p>
              </div>
              <a href="/history" className="text-secondary font-label-md text-label-md hover:underline flex items-center gap-1">
                Ver Tudo <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {history.slice(0, 3).map(offer => (
                <div key={offer.id} className="bg-white rounded-xl border border-outline-variant/30 shadow-md p-md flex gap-md hover:shadow-xl transition-shadow group">
                  {offer.image && (
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-container-low flex-shrink-0">
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-primary truncate">{offer.title}</p>
                    {offer.originalPrice && (
                      <p className="font-body-md text-on-surface-variant line-through text-xs">R$ {offer.originalPrice}</p>
                    )}
                    <p className="font-headline-sm text-headline-sm text-action-green">R$ {offer.price}</p>
                    <button
                      onClick={() => {
                        if (offer.message) navigator.clipboard.writeText(offer.message)
                      }}
                      className="mt-2 text-xs text-secondary flex items-center gap-1 hover:underline"
                    >
                      <span className="material-symbols-outlined text-sm">content_copy</span>
                      Copiar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* How it works */}
        <section className="px-margin-mobile md:px-margin-desktop py-xl bg-surface-container-low">
          <div className="max-w-4xl mx-auto">
            <h3 className="font-headline-md text-headline-md text-on-surface text-center mb-8">Como Funciona</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {[
                { icon: 'link', step: '1', title: 'Cole o Link', desc: 'Copie o link de qualquer produto nos sites suportados.' },
                { icon: 'auto_awesome', step: '2', title: 'Extração Automática', desc: 'A IA extrai título, preço e imagem do produto automaticamente.' },
                { icon: 'send', step: '3', title: 'Envie no WhatsApp', desc: 'Copie a mensagem pronta ou envie direto para o WhatsApp.' },
              ].map(item => (
                <div key={item.step} className="bg-white rounded-xl p-lg shadow-sm border border-outline-variant/20 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mx-auto mb-4 shadow-md">
                    <span className="font-headline-md text-headline-md">{item.step}</span>
                  </div>
                  <span className="material-symbols-outlined text-action-green text-3xl mb-3 block" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                  <h4 className="font-headline-sm text-headline-sm text-primary mb-2">{item.title}</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />
    </div>
  )
}

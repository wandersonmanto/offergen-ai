'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense } from 'react'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import Footer from '@/components/Footer'
import WhatsAppPreview from '@/components/WhatsAppPreview'
import { useHistory } from '@/hooks/useHistory'
import { buildWhatsAppMessage, isShopeeShareText } from '@/lib/scrapers'
import type { ProductData } from '@/lib/scrapers'

function GenerateContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { saveOffer } = useHistory()

  const initialUrl = searchParams.get('url') || ''

  const [inputUrl, setInputUrl] = useState(initialUrl)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)

  const [form, setForm] = useState({
    title: '',
    price: '',
    originalPrice: '',
    installments: '',
    coupon: '',
    image: '',
    url: initialUrl,
    discount: 0,
  })

  const fetchProduct = useCallback(async (url: string) => {
    if (!url) return
    setLoading(true)
    setLoadError('')

    try {
      const res = await fetch(`/api/scrape?url=${encodeURIComponent(url)}`)
      const data = await res.json()

      if (!res.ok) {
        setLoadError(data.error || 'Erro ao extrair produto.')
        return
      }

      setForm({
        title: data.title || '',
        price: data.price || '',
        originalPrice: data.originalPrice || '',
        installments: data.installments || '',
        coupon: '',
        image: data.image || '',
        url: data.url || url,
        discount: data.discount || 0,
      })
      setSaved(false)
    } catch {
      setLoadError('Erro de conexão. Verifique sua internet.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (initialUrl) fetchProduct(initialUrl)
  }, [initialUrl, fetchProduct])

  const message = buildWhatsAppMessage(form)

  function handleField(field: string, value: string) {
    setForm(prev => {
      const updated = { ...prev, [field]: value }
      if (field === 'price' || field === 'originalPrice') {
        const orig = parseFloat(updated.originalPrice.replace(',', '.'))
        const curr = parseFloat(updated.price.replace(',', '.'))
        updated.discount = orig > curr && orig > 0 ? Math.round(((orig - curr) / orig) * 100) : 0
      }
      return updated
    })
    setSaved(false)
  }

  function handleCopy() {
    navigator.clipboard.writeText(message).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
    if (!saved) {
      saveOffer({ ...form, message })
      setSaved(true)
    }
  }

  function handleWhatsApp() {
    const encoded = encodeURIComponent(message)
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank')
    if (!saved) {
      saveOffer({ ...form, message })
      setSaved(true)
    }
  }

  function handleNewSearch(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = inputUrl.trim()
    if (!trimmed) return
    router.push(`/generate?url=${encodeURIComponent(trimmed)}`)
    fetchProduct(trimmed)
    setForm(prev => ({ ...prev, url: trimmed }))
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pb-20 md:pb-0 px-margin-mobile md:px-margin-desktop py-8 max-w-7xl mx-auto w-full">

        {/* URL input bar */}
        <form onSubmit={handleNewSearch} className="flex gap-2 mb-8">
          <div className="flex-grow relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary/60">link</span>
            <input
              type="text"
              value={inputUrl}
              onChange={e => setInputUrl(e.target.value)}
              placeholder="Cole outro link ou texto da Shopee..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-outline-variant bg-white text-on-surface font-body-md outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-action-green text-white font-button-text text-button-text px-6 py-3 rounded-xl btn-3d flex items-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
            ) : (
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            )}
            <span className="hidden sm:inline">GERAR</span>
          </button>
        </form>

        {/* Loading skeleton */}
        {loading && (
          <div className="flex flex-col md:flex-row gap-gutter lg:gap-xl animate-pulse">
            <div className="flex-1 space-y-4">
              <div className="h-8 bg-surface-container rounded-xl w-48" />
              <div className="bg-white rounded-xl border border-outline-variant p-lg space-y-4">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-surface-container rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-surface-container rounded w-3/4" />
                    <div className="h-4 bg-surface-container rounded w-1/2" />
                  </div>
                </div>
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-12 bg-surface-container rounded-lg" />
                ))}
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="w-[340px] h-[600px] bg-surface-container rounded-[40px]" />
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && loadError && (
          <div className="bg-error-container text-on-error-container rounded-xl p-lg flex items-start gap-3 mb-6 border border-error/20">
            <span className="material-symbols-outlined text-error flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
            <div>
              <p className="font-label-md text-label-md font-bold mb-1">Erro ao extrair produto</p>
              <p className="font-body-md text-body-md">{loadError}</p>
            </div>
          </div>
        )}

        {/* Editor + Preview */}
        {!loading && form.title && (
          <div className="flex flex-col md:flex-row gap-gutter lg:gap-xl">
            {/* Left: Editor */}
            <section className="flex-1 space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary-container p-3 rounded-xl shadow-md">
                  <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                </div>
                <div>
                  <h2 className="font-headline-md text-headline-md text-primary">Editor de Oferta</h2>
                  <p className="font-body-md text-on-surface-variant">Edite os dados extraídos se necessário.</p>
                </div>
              </div>

              <div className="bg-surface-white border border-outline-variant p-lg rounded-xl shadow-lg space-y-5">
                {/* Product preview mini */}
                {form.image && (
                  <div className="flex gap-4 p-md bg-surface-container rounded-lg border border-outline-variant/30">
                    <div className="w-24 h-24 bg-white rounded-lg overflow-hidden border border-outline-variant flex items-center justify-center flex-shrink-0">
                      <img
                        src={form.image}
                        alt={form.title}
                        className="w-full h-full object-contain"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex items-center">
                      <p className="font-body-md text-on-surface-variant text-sm line-clamp-3">{form.title}</p>
                    </div>
                  </div>
                )}

                {/* Title */}
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-primary">Título do Produto</label>
                  <input
                    className="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary outline-none"
                    value={form.title}
                    onChange={e => handleField('title', e.target.value)}
                  />
                </div>

                {/* Prices */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-label-md text-label-md text-primary">Preço De (R$)</label>
                    <input
                      className="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary outline-none"
                      placeholder="0,00"
                      value={form.originalPrice}
                      onChange={e => handleField('originalPrice', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-label-md text-label-md text-primary">Preço Por (R$)</label>
                    <input
                      className="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary outline-none font-bold text-action-green"
                      placeholder="0,00"
                      value={form.price}
                      onChange={e => handleField('price', e.target.value)}
                    />
                  </div>
                </div>

                {/* Installments */}
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-primary">Condição de Pagamento</label>
                  <input
                    className="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Ex: 10x sem juros no cartão 💳"
                    value={form.installments}
                    onChange={e => handleField('installments', e.target.value)}
                  />
                </div>

                {/* Coupon */}
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-primary flex items-center gap-1">
                    🎟️ Cupom
                    <span className="font-body-md text-on-surface-variant text-xs font-normal">(opcional)</span>
                  </label>
                  <input
                    className="w-full bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary outline-none uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal"
                    placeholder="Ex: PROMO10"
                    value={form.coupon}
                    onChange={e => handleField('coupon', e.target.value.toUpperCase())}
                  />
                  {form.coupon && (
                    <p className="font-label-md text-label-md text-action-green">
                      Vai aparecer: Use o Cupom: <strong>{form.coupon}</strong>
                    </p>
                  )}
                </div>

                {/* Link */}
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-primary">Link da Oferta</label>
                  <div className="flex gap-2">
                    <input
                      className="flex-1 bg-surface-light border-none rounded-lg px-3 py-2 font-body-md focus:ring-2 focus:ring-primary outline-none truncate"
                      value={form.url}
                      onChange={e => handleField('url', e.target.value)}
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(form.url)}
                      className="bg-secondary p-2 rounded-lg text-white hover:bg-primary transition-colors"
                    >
                      <span className="material-symbols-outlined">content_copy</span>
                    </button>
                  </div>
                </div>

                {/* Message preview (text) */}
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">chat</span>
                    Mensagem Gerada
                  </label>
                  <textarea
                    readOnly
                    rows={7}
                    value={message}
                    className="w-full bg-surface-container border border-outline-variant rounded-lg px-3 py-2 font-body-md text-sm text-on-surface resize-none outline-none"
                  />
                </div>

                {/* Actions */}
                <div className="pt-2 border-t border-outline-variant flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center gap-2 bg-surface-container-highest text-primary font-button-text text-button-text py-3 rounded-lg hover:bg-surface-dim transition-all active:scale-[0.98]"
                  >
                    <span className="material-symbols-outlined">{copied ? 'check' : 'content_copy'}</span>
                    {copied ? 'Copiado!' : 'Copiar Mensagem'}
                  </button>
                  <button
                    onClick={handleWhatsApp}
                    className="flex-1 flex items-center justify-center gap-2 bg-action-green text-white font-button-text text-button-text py-3 rounded-lg btn-3d transition-all active:scale-[0.98]"
                  >
                    <span className="material-symbols-outlined">send</span>
                    Enviar para WhatsApp
                  </button>
                </div>

                {saved && (
                  <p className="text-center font-label-md text-label-md text-action-green">
                    ✓ Salvo no histórico
                  </p>
                )}
              </div>
            </section>

            {/* Right: WhatsApp Preview */}
            <section className="flex-1 flex flex-col items-center">
              <div className="flex items-center justify-between w-full max-w-[360px] mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-secondary p-3 rounded-xl shadow-md">
                    <span className="material-symbols-outlined text-white">smartphone</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-primary">Preview</h2>
                </div>
                <div className="bg-surface-container rounded-full px-4 py-1">
                  <span className="font-label-md text-label-md text-on-surface-variant">WhatsApp</span>
                </div>
              </div>

              <WhatsAppPreview
                title={form.title}
                price={form.price}
                originalPrice={form.originalPrice}
                installments={form.installments}
                coupon={form.coupon}
                url={form.url}
                image={form.image}
                discount={form.discount}
              />
            </section>
          </div>
        )}

        {/* Empty state — no URL yet */}
        {!loading && !loadError && !form.title && !initialUrl && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="material-symbols-outlined text-outline text-[80px] mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">Nenhum produto carregado</h3>
            <p className="font-body-md text-on-surface-variant">Cole um link de produto acima para começar.</p>
          </div>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  )
}

export default function GeneratePage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-5xl animate-spin">progress_activity</span>
        </main>
      </div>
    }>
      <GenerateContent />
    </Suspense>
  )
}

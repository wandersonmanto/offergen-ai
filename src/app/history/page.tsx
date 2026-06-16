'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import Footer from '@/components/Footer'
import { useHistory } from '@/hooks/useHistory'

function formatDate(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffH = diffMs / 3600000

  if (diffH < 1) return 'Agora há pouco'
  if (diffH < 24) return `Hoje, ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
  if (diffH < 48) return `Ontem, ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`

  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
}

const PAGE_SIZE = 10

export default function HistoryPage() {
  const { history, removeOffer, clearHistory } = useHistory()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return history.filter(o => o.title?.toLowerCase().includes(q) || o.url?.toLowerCase().includes(q))
  }, [history, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleCopy(id: string, message: string) {
    navigator.clipboard.writeText(message || '')
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  function handleClear() {
    clearHistory()
    setConfirmClear(false)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pb-20 md:pb-0 w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">

        {/* Page header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary mb-1">Histórico de Ofertas</h2>
            <p className="font-body-md text-on-surface-variant">
              {history.length} oferta{history.length !== 1 ? 's' : ''} gerada{history.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <Link
              href="/"
              className="flex items-center gap-2 bg-action-green text-white font-button-text text-button-text px-5 py-2.5 rounded-lg btn-3d"
            >
              <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
              Nova Oferta
            </Link>
            {history.length > 0 && (
              <button
                onClick={() => setConfirmClear(true)}
                className="flex items-center gap-2 border border-outline-variant text-on-surface-variant font-label-md text-label-md px-4 py-2.5 rounded-lg hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-base">delete_sweep</span>
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Confirm clear dialog */}
        {confirmClear && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-2xl">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-2">Limpar histórico?</h3>
              <p className="font-body-md text-on-surface-variant mb-6">Esta ação não pode ser desfeita.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setConfirmClear(false)}
                  className="flex-1 border border-outline-variant text-on-surface font-button-text py-2.5 rounded-lg hover:bg-surface-container transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleClear}
                  className="flex-1 bg-error text-on-error font-button-text py-2.5 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Limpar Tudo
                </button>
              </div>
            </div>
          </div>
        )}

        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="material-symbols-outlined text-outline text-[80px] mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">Nenhuma oferta ainda</h3>
            <p className="font-body-md text-on-surface-variant mb-6">Gere sua primeira oferta para ela aparecer aqui.</p>
            <Link href="/" className="bg-primary text-on-primary font-button-text text-button-text px-6 py-3 rounded-lg hover:bg-secondary transition-colors">
              Gerar Oferta
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* Filter sidebar */}
            <aside className="lg:col-span-3 space-y-4">
              <div className="glass-card rounded-xl p-5 shadow-sm">
                <h3 className="font-label-md text-label-md text-primary uppercase tracking-wider mb-4">Filtrar</h3>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base">search</span>
                  <input
                    type="text"
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(1) }}
                    placeholder="Buscar produto..."
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-outline-variant rounded-lg font-body-md text-sm outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>

              {/* Summary stats */}
              <div className="glass-card rounded-xl p-5 shadow-sm">
                <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-3">Resumo</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-body-md text-on-surface-variant text-sm">Total de ofertas</span>
                    <span className="font-headline-sm text-headline-sm text-primary">{history.length}</span>
                  </div>
                  {search && (
                    <div className="flex justify-between items-center">
                      <span className="font-body-md text-on-surface-variant text-sm">Resultados</span>
                      <span className="font-headline-sm text-headline-sm text-secondary">{filtered.length}</span>
                    </div>
                  )}
                </div>
              </div>
            </aside>

            {/* Table */}
            <div className="lg:col-span-9">
              <div className="glass-card rounded-xl overflow-hidden shadow-md">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-surface-container-high border-b border-outline-variant/30">
                        <th className="px-5 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Produto</th>
                        <th className="px-5 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Data</th>
                        <th className="px-5 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Preço</th>
                        <th className="px-5 py-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/20">
                      {paginated.map(offer => (
                        <tr key={offer.id} className="hover:bg-surface-container-low transition-colors group">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              {offer.image ? (
                                <div className="h-11 w-11 rounded-lg bg-white overflow-hidden flex-shrink-0 border border-outline-variant/30 p-0.5">
                                  <img
                                    src={offer.image}
                                    alt={offer.title}
                                    className="h-full w-full object-contain"
                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                                  />
                                </div>
                              ) : (
                                <div className="h-11 w-11 rounded-lg bg-surface-container flex items-center justify-center flex-shrink-0">
                                  <span className="material-symbols-outlined text-on-surface-variant text-base">image</span>
                                </div>
                              )}
                              <div className="min-w-0">
                                <p className="font-label-md text-label-md text-primary truncate max-w-[200px]">{offer.title}</p>
                                {offer.discount && offer.discount > 0 ? (
                                  <span className="text-[10px] text-action-green bg-action-green/10 px-1.5 py-0.5 rounded font-bold">-{offer.discount}% OFF</span>
                                ) : null}
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3 font-body-md text-body-md text-on-surface-variant whitespace-nowrap">
                            {formatDate(offer.createdAt)}
                          </td>
                          <td className="px-5 py-3">
                            {offer.originalPrice && (
                              <p className="font-body-md text-on-surface-variant line-through text-xs">R$ {offer.originalPrice}</p>
                            )}
                            <p className="font-label-md text-label-md text-primary">R$ {offer.price}</p>
                          </td>
                          <td className="px-5 py-3 text-right">
                            <div className="flex justify-end gap-1">
                              <button
                                onClick={() => handleCopy(offer.id, offer.message || '')}
                                title="Copiar mensagem"
                                className="p-2 hover:bg-primary-container/20 rounded-lg text-primary transition-all"
                              >
                                <span className="material-symbols-outlined text-[18px]">{copiedId === offer.id ? 'check' : 'content_copy'}</span>
                              </button>
                              <Link
                                href={`/generate?url=${encodeURIComponent(offer.url || '')}`}
                                title="Editar"
                                className="p-2 hover:bg-primary-container/20 rounded-lg text-primary transition-all"
                              >
                                <span className="material-symbols-outlined text-[18px]">edit</span>
                              </Link>
                              <button
                                onClick={() => {
                                  const msg = encodeURIComponent(offer.message || '')
                                  window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank')
                                }}
                                title="Enviar WhatsApp"
                                className="p-2 hover:bg-action-green/10 rounded-lg text-action-green transition-all"
                              >
                                <span className="material-symbols-outlined text-[18px]">send</span>
                              </button>
                              <button
                                onClick={() => removeOffer(offer.id)}
                                title="Remover"
                                className="p-2 hover:bg-error-container rounded-lg text-error transition-all"
                              >
                                <span className="material-symbols-outlined text-[18px]">delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="px-5 py-3 bg-surface-container-low flex justify-between items-center border-t border-outline-variant/30">
                    <p className="font-label-md text-label-md text-on-surface-variant">
                      {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} de {filtered.length}
                    </p>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="p-1 border border-outline-variant rounded hover:bg-white transition-colors disabled:opacity-40"
                      >
                        <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                      </button>
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const p = i + Math.max(1, page - 2)
                        if (p > totalPages) return null
                        return (
                          <button
                            key={p}
                            onClick={() => setPage(p)}
                            className={`w-8 h-8 rounded font-label-md text-label-md transition-colors ${
                              p === page
                                ? 'bg-primary text-on-primary'
                                : 'border border-outline-variant hover:bg-white'
                            }`}
                          >
                            {p}
                          </button>
                        )
                      })}
                      <button
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        className="p-1 border border-outline-variant rounded hover:bg-white transition-colors disabled:opacity-40"
                      >
                        <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  )
}

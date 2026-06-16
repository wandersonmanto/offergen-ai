'use client'

import { useState, useEffect, useCallback } from 'react'
import type { ProductData } from '@/lib/scrapers'

export interface OfferEntry extends Partial<ProductData> {
  id: string
  createdAt: string
  message: string
}

const STORAGE_KEY = 'offergen_history'
const MAX_ENTRIES = 100

export function useHistory() {
  const [history, setHistory] = useState<OfferEntry[]>([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setHistory(JSON.parse(stored))
    } catch {
      // ignore
    }
  }, [])

  const saveOffer = useCallback((entry: Omit<OfferEntry, 'id' | 'createdAt'>) => {
    const newEntry: OfferEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setHistory(prev => {
      const updated = [newEntry, ...prev].slice(0, MAX_ENTRIES)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
    return newEntry
  }, [])

  const removeOffer = useCallback((id: string) => {
    setHistory(prev => {
      const updated = prev.filter(e => e.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return { history, saveOffer, removeOffer, clearHistory }
}

import { NextRequest, NextResponse } from 'next/server'
import * as cheerio from 'cheerio'
import {
  SUPPORTED_SITES,
  isShopeeShareText,
  extractTitleFromShopeeUrl,
  parseShopeeShareText,
  extractFromJsonLd,
  extractFromOpenGraph,
  extractSiteSpecific,
  type ProductData,
} from '@/lib/scrapers'

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  'Accept-Language': 'pt-BR,pt;q=0.9',
  'Cache-Control': 'no-cache',
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url')

  if (!url) {
    return NextResponse.json({ error: 'URL é obrigatória' }, { status: 400 })
  }

  // Shopee share text is not a URL — parse it directly, then try to fetch
  // the product page to retrieve the og:image (best-effort, no failure on error).
  if (isShopeeShareText(url)) {
    const product = parseShopeeShareText(url)
    if (!product || !product.url) {
      return NextResponse.json(
        { error: 'Não foi possível extrair dados do texto da Shopee.' },
        { status: 422 }
      )
    }

    try {
      const shopeeRes = await fetch(product.url, {
        headers: FETCH_HEADERS,
        redirect: 'follow',
        signal: AbortSignal.timeout(10000),
      })
      if (shopeeRes.ok) {
        const html = await shopeeRes.text()
        const $ = cheerio.load(html)
        const ogImage = $('meta[property="og:image"]').attr('content') || ''
        if (ogImage) product.image = ogImage
      }
    } catch {
      // Image fetch failed — return without image
    }

    return NextResponse.json(product)
  }

  // Basic syntax check only — do NOT validate hostname here.
  // Affiliate links (meli.la, olhar.site, s.shopee.com.br, etc.) redirect to the
  // actual product page. fetch() with redirect:'follow' handles all of them the same way.
  try {
    new URL(url)
  } catch {
    return NextResponse.json({ error: 'URL inválida. Verifique o link.' }, { status: 400 })
  }

  try {
    // fetch() follows 301/302/307/308 redirects automatically.
    // response.url contains the final destination after all hops.
    const response = await fetch(url, {
      headers: FETCH_HEADERS,
      redirect: 'follow',
      signal: AbortSignal.timeout(20000),
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    // Use the final URL (after redirects) to identify the site
    const finalUrl = response.url || url
    const finalHostname = new URL(finalUrl).hostname.replace(/^www\./, '')

    if (!SUPPORTED_SITES.some(site => finalHostname.includes(site))) {
      return NextResponse.json(
        {
          error: `Link redireciona para "${finalHostname}", que não é um site suportado.\nSites aceitos: ${SUPPORTED_SITES.join(', ')}`,
        },
        { status: 400 }
      )
    }

    const html = await response.text()
    const $ = cheerio.load(html)

    const jsonLd = extractFromJsonLd($)
    const og = extractFromOpenGraph($)
    const specific = extractSiteSpecific($, finalHostname, finalUrl)

    // Nuvemshop (pontomaxonline): site-specific takes priority.
    // JSON-LD "Product" entries there are related products, not the page product.
    const isNuvemshop = finalHostname.includes('pontomaxonline.com.br')

    const merged: Partial<ProductData> = {
      title: (isNuvemshop ? specific.title : jsonLd.title) || specific.title || og.title || '',
      price: (isNuvemshop ? specific.price : jsonLd.price) || specific.price || og.price || '',
      originalPrice:
        (isNuvemshop ? specific.originalPrice : jsonLd.originalPrice) ||
        specific.originalPrice ||
        '',
      image: (isNuvemshop ? specific.image : jsonLd.image) || specific.image || og.image || '',
      installments: specific.installments || '',
      // Keep the original affiliate/shortener URL so commission tracking works
      url: url,
      discount: 0,
    }

    // Shopee renders client-side — OG tags are often empty server-side.
    // Extract title from the final product URL slug as fallback, or use a
    // placeholder so the editor opens and the user can fill in the data.
    if (!merged.title && finalHostname.includes('shopee.com.br')) {
      merged.title =
        extractTitleFromShopeeUrl(finalUrl) ||
        extractTitleFromShopeeUrl(url) ||
        'Produto Shopee'
    }

    if (!merged.title) {
      return NextResponse.json(
        {
          error:
            'Não foi possível extrair dados do produto. Verifique se o link é de uma página de produto.',
        },
        { status: 422 }
      )
    }

    if (merged.originalPrice && merged.price) {
      const orig = parseFloat(merged.originalPrice.replace(',', '.'))
      const curr = parseFloat(merged.price.replace(',', '.'))
      if (orig > curr && orig > 0) {
        merged.discount = Math.round(((orig - curr) / orig) * 100)
      }
    }

    return NextResponse.json(merged)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro desconhecido'
    if (message.includes('timeout') || message.includes('abort')) {
      return NextResponse.json(
        { error: 'Tempo de resposta excedido. O site demorou para responder.' },
        { status: 408 }
      )
    }
    return NextResponse.json({ error: `Erro ao acessar o produto: ${message}` }, { status: 500 })
  }
}

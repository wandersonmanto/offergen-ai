import * as cheerio from 'cheerio'

export interface ProductData {
  title: string
  price: string
  originalPrice: string
  image: string
  url: string
  installments: string
  coupon: string
  discount: number
}

export const SUPPORTED_SITES = [
  'americanas.com.br',
  'mercadolivre.com.br',
  'shopee.com.br',
  's.shopee.com.br',
  'amazon.com.br',
  'magazineluiza.com.br',
  'pontomaxonline.com.br',
]

// Detect if a string is a Shopee share text (not a plain URL).
// Known formats:
//   "Dê uma olhada em TITLE por R$PRICE. Compre na Shopee agora! URL"
//   "Confira TITLE com X% de desconto! Somente R$PRICE. Encontre na Shopee agora! URL"
export function isShopeeShareText(input: string): boolean {
  return (
    input.includes('Compre na Shopee agora!') ||
    input.includes('Encontre na Shopee agora!') ||
    (input.includes('shopee.com.br') && input.includes('Dê uma olhada em'))
  )
}

// Extract product title from a Shopee product URL slug.
// Shopee product URLs follow the pattern: /PRODUCT-NAME-i.SHOPID.ITEMID
// e.g. /Fone-Bluetooth-XY-i.123456.987654321 → "Fone Bluetooth XY"
export function extractTitleFromShopeeUrl(url: string): string {
  try {
    const u = new URL(url)
    const slug = u.pathname.split('/').pop() || ''
    const match = slug.match(/^(.+)-i\.\d+\.\d+/)
    if (!match) return ''
    return match[1]
      .replace(/-/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  } catch {
    return ''
  }
}

// Parse the Shopee share text and return structured product data.
// Handles formats:
//   "Dê uma olhada em TITLE por R$PRICE. Compre na Shopee agora! URL"
//   "Dê uma olhada em TITLE (de R$ORIG por R$PRICE). Compre na Shopee agora! URL"
//   "Confira TITLE com X% de desconto! Somente R$PRICE. Encontre na Shopee agora! URL"
export function parseShopeeShareText(text: string): Partial<ProductData> | null {
  // Extract the affiliate/short URL (s.shopee.com.br or shopee.com.br)
  const urlMatch = text.match(/https?:\/\/[^\s]+shopee[^\s]+/)
  if (!urlMatch) return null
  const url = urlMatch[0]

  // "Confira TITLE com X% de desconto! Somente R$PRICE."
  const confira = text.match(/Confira (.+?) com (\d+)% de desconto! Somente R\$([\d.,]+)\./)
  if (confira) {
    const curr = normalizePrice(confira[3])
    const discountPct = parseInt(confira[2], 10)
    // Back-calculate original price from discount percentage
    const currNum = parseFloat(curr.replace(',', '.'))
    const origNum = discountPct > 0 && discountPct < 100
      ? Math.round((currNum / (1 - discountPct / 100)) * 100) / 100
      : 0
    const orig = origNum > 0 ? String(origNum.toFixed(2)).replace('.', ',') : ''
    return {
      title: confira[1].trim(),
      price: curr,
      originalPrice: orig,
      discount: discountPct,
      url,
      image: '',
      installments: '',
    }
  }

  // Format with original price: "TITLE (de R$ORIG por R$PRICE)."
  const withOrig = text.match(
    /Dê uma olhada em (.+?)\s*\(de R\$([\d.,]+)\s+por R\$([\d.,]+)\)\./
  )
  if (withOrig) {
    const orig = normalizePrice(withOrig[2])
    const curr = normalizePrice(withOrig[3])
    return {
      title: withOrig[1].trim(),
      originalPrice: orig,
      price: curr,
      discount: calcDiscount(orig, curr),
      url,
      image: '',
      installments: '',
    }
  }

  // Simple / range format: "TITLE por R$PRICE." or "TITLE por R$PRICE - R$PRICE2."
  // When there's a range, treat the lower as current and the higher as original.
  const simple = text.match(/Dê uma olhada em (.+?)\s+por R\$([\d.,]+)(?:\s*-\s*R\$([\d.,]+))?\./)
  if (simple) {
    const curr = normalizePrice(simple[2])
    const orig = simple[3] ? normalizePrice(simple[3]) : ''
    return {
      title: simple[1].trim(),
      price: curr,
      originalPrice: orig,
      discount: orig ? calcDiscount(orig, curr) : 0,
      url,
      image: '',
      installments: '',
    }
  }

  // Text contained a Shopee URL but no recognisable description — return URL only
  return { url, title: '', price: '', originalPrice: '', image: '', installments: '', discount: 0 }
}

function calcDiscount(original: string, current: string): number {
  const o = parseFloat(original.replace(',', '.'))
  const c = parseFloat(current.replace(',', '.'))
  if (!o || !c || c >= o) return 0
  return Math.round(((o - c) / o) * 100)
}

function normalizePrice(raw: string): string {
  if (!raw) return ''
  // Collapse whitespace first
  const text = raw.replace(/\s+/g, ' ').trim()
  // Extract the FIRST valid price pattern from the string.
  // This prevents repeated values ("375,90375,90...") when .text() captures
  // multiple child elements that each render the same price.
  // Matches: "1.287,90"  "1287,90"  "375,90"
  const match = text.match(/\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2}/)
  if (match) {
    // Remove thousand-separator dots: 1.287,90 → 1287,90
    return match[0].replace(/\.(\d{3})/g, '$1')
  }
  // Fallback: digits only (no decimal)
  const digits = text.replace(/[^\d]/g, '')
  return digits
}

// Collapse all whitespace (tabs, newlines, multiple spaces) into a single space
function collapseWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

// Normalize image URLs:
// "//cdn.com/img.jpg"  → "https://cdn.com/img.jpg"
// "http://cdn.com/..." → "https://cdn.com/..."
function normalizeImageUrl(url: string): string {
  if (!url) return ''
  if (url.startsWith('//')) return 'https:' + url
  if (url.startsWith('http://')) return 'https://' + url.slice(7)
  return url
}

// Convert Nuvemshop data-product-price (centavos integer) to "1287,90"
function centavosToPrice(centavos: string): string {
  const n = parseInt(centavos, 10)
  if (isNaN(n)) return ''
  return (n / 100).toFixed(2).replace('.', ',')
}

// Parse Mercado Livre aria-label prices:
// "Agora: 199 reais com 90 centavos" → "199,90"
// "Antes: 299 reais"                 → "299,00"
// "19 reais com 79 centavos"         → "19,79"
function parseMLAriaPrice(ariaLabel: string): string {
  if (!ariaLabel) return ''
  const match = ariaLabel.match(/(\d[\d.]*)\s+reais(?:\s+com\s+(\d+)\s+centavos)?/)
  if (!match) return ''
  const reais = match[1].replace(/\./g, '')
  const centavos = match[2] ?? '00'
  return `${reais},${centavos.padEnd(2, '0')}`
}

export function extractFromJsonLd($: cheerio.CheerioAPI): Partial<ProductData> {
  const result: Partial<ProductData> = {}

  $('script[type="application/ld+json"]').each((_, el) => {
    // Skip Nuvemshop related-product items — they are listed products, not the page product
    const component = $(el).attr('data-component') || ''
    if (component === 'structured-data.item') return

    try {
      const data = JSON.parse($(el).html() || '{}')
      const items = Array.isArray(data) ? data : [data]

      for (const item of items) {
        const product =
          item['@type'] === 'Product'
            ? item
            : item['@graph']?.find((n: { '@type': string }) => n['@type'] === 'Product')

        if (!product) continue

        if (!result.title && product.name) result.title = product.name

        if (!result.image && product.image) {
          let img = Array.isArray(product.image) ? product.image[0] : product.image
          if (typeof img === 'object' && (img as { url?: string }).url) {
            img = (img as { url: string }).url
          }
          result.image = normalizeImageUrl(String(img))
        }

        const offers = product.offers || product.Offers
        if (offers) {
          const offer = Array.isArray(offers) ? offers[0] : offers
          const price = offer.price || offer.lowPrice
          if (!result.price && price) {
            result.price = String(price).replace('.', ',')
          }
        }
      }
    } catch {
      // skip malformed JSON-LD
    }
  })

  return result
}

export function extractFromOpenGraph($: cheerio.CheerioAPI): Partial<ProductData> {
  const get = (prop: string) => $(`meta[property="${prop}"]`).attr('content') || ''

  return {
    title: get('og:title') || $('title').text().trim(),
    image: normalizeImageUrl(get('og:image')),
    price: get('product:price:amount') || get('og:price:amount'),
  }
}

export function extractSiteSpecific(
  $: cheerio.CheerioAPI,
  hostname: string,
  _url: string
): Partial<ProductData> {
  if (hostname.includes('americanas.com.br')) {
    return {
      title:
        $('[data-testid="product-name"]').first().text().trim() ||
        $('h1.product-name').first().text().trim(),
      price: normalizePrice(
        $('[data-testid="best-price"]').first().text() ||
          $('[class*="finalPrice"]').first().text()
      ),
      originalPrice: normalizePrice(
        $('[data-testid="old-price"]').first().text() ||
          $('[class*="listPrice"]').first().text()
      ),
      image: normalizeImageUrl(
        $('[data-testid="image-selected"]').attr('src') ||
        $('[class*="productImage"] img').first().attr('src') ||
        ''
      ),
    }
  }

  if (hostname.includes('mercadolivre.com.br')) {
    // Mercado Livre has two different page layouts:
    // 1. Standard product page (/MLB-...) → classes: price-tag-fraction, price-tag-cents
    // 2. Social/affiliate page (/social/...) → classes: poly-price__current, andes-money-amount
    //
    // The most reliable extraction uses aria-label attributes that ML sets on price elements.
    // These contain plain text like "Agora: 199 reais com 90 centavos".

    // --- CURRENT PRICE ---
    // Social page: aria-label on .poly-price__current span[role="img"]
    const currentAriaLabel =
      $('.poly-price__current span[role="img"]').attr('aria-label') || ''
    // Standard page: fraction + cents spans
    const fraction = $('[class*="price-tag-fraction"]').first().text().trim()
    const cents = $('[class*="price-tag-cents"]').first().text().trim()

    const price =
      parseMLAriaPrice(currentAriaLabel) ||
      normalizePrice(fraction + (cents ? ',' + cents : ''))

    // --- ORIGINAL PRICE ---
    // Social page: <s aria-label="Antes: 299 reais">
    const originalAriaLabel =
      $('s[aria-label*="Antes:"]').attr('aria-label') ||
      $('[class*="andes-money-amount--previous"]').attr('aria-label') ||
      ''
    // Standard page: strikethrough price-tag
    const origFraction =
      $('[class*="price-tag--strikethrough"] [class*="price-tag-fraction"]').first().text()

    const originalPrice =
      parseMLAriaPrice(originalAriaLabel) ||
      normalizePrice(origFraction)

    // --- INSTALLMENTS ---
    // Social page: .poly-price__installments  e.g. "12x R$19,79 sem juros"
    const installments = collapseWhitespace(
      $('.poly-price__installments').first().text() ||
      $('[class*="ui-pdp-payment"]').first().text()
    )

    // --- TITLE ---
    const title =
      $('h1.ui-pdp-title').first().text().trim() ||
      $('[class*="ui-pdp-title"]').first().text().trim() ||
      $('h2.poly-component__title').first().text().trim() ||
      $('[class*="poly-component__title"]').first().text().trim()

    // --- IMAGE ---
    const image = normalizeImageUrl(
      $('[class*="ui-pdp-gallery__figure"] img').first().attr('src') ||
      $('[class*="ui-pdp-image"]').first().attr('src') ||
      $('img.poly-component__picture').first().attr('src') ||
      $('[class*="poly-component__picture"]').first().attr('src') ||
      ''
    )

    return { title, price, originalPrice, installments, image }
  }

  if (hostname.includes('magazineluiza.com.br')) {
    return {
      title:
        $('[data-testid="heading-product-title"]').first().text().trim() ||
        $('h1[class*="Title"]').first().text().trim(),
      price: normalizePrice(
        $('[data-testid="price-value"]').first().text() ||
          $('[class*="sc-kpDqfB"]').first().text()
      ),
      originalPrice: normalizePrice($('[data-testid="original-price-value"]').first().text()),
      image: normalizeImageUrl(
        $('[data-testid="image-selected-thumbnail"] img').first().attr('src') ||
        $('[class*="ProductImage"] img').first().attr('src') ||
        ''
      ),
    }
  }

  if (hostname.includes('amazon.com.br')) {
    return {
      title: $('#productTitle').first().text().trim(),
      price: normalizePrice(
        $('.a-price-whole').first().text() + ',' + $('.a-price-fraction').first().text()
      ),
      originalPrice: normalizePrice($('.a-text-price .a-offscreen').first().text()),
      image: normalizeImageUrl($('#landingImage').attr('src') || $('#imgBlkFront').attr('src') || ''),
      installments: collapseWhitespace($('#installmentCalculator_feature_div').first().text()),
    }
  }

  if (hostname.includes('shopee.com.br')) {
    // Shopee renders client-side — rely on meta tags (best-effort)
    return {
      title: $('meta[property="og:title"]').attr('content') || $('title').text().trim(),
      image: $('meta[property="og:image"]').attr('content') || '',
    }
  }

  if (hostname.includes('pontomaxonline.com.br')) {
    // Nuvemshop/Tiendanube platform
    //
    // TITLE: <h1> is correct. JSON-LD "Product" entries are related products, not the page product.
    const title = $('h1').first().text().trim()

    // PRICE: data-product-price attribute stores centavos as integer (e.g. "128790" = R$1287,90)
    const priceRaw = $('#price_display').attr('data-product-price')
    const price = priceRaw ? centavosToPrice(priceRaw) : normalizePrice($('#price_display').text())

    // ORIGINAL PRICE: compare price container (hidden when no discount)
    const comparePriceRaw = $('#compare_price_display').attr('data-compare-price')
    const originalPrice = comparePriceRaw
      ? centavosToPrice(comparePriceRaw)
      : normalizePrice($('.js-compare-price-display').text())

    // IMAGE — Nuvemshop serves images via protocol-relative URLs (//cdn...)
    // Priority:
    // 1. High-priority img (main product photo, loaded first)
    // 2. <link rel="preload" as="image"> in <head>
    // 3. Lazy-loaded img whose data-src points to /products/ path
    // 4. og:image meta tag (http:// — needs normalisation)
    const rawImage =
      $('img[fetchpriority="high"]').first().attr('src') ||
      $('link[rel="preload"][as="image"]').first().attr('href') ||
      $('img[data-src*="/products/"]').first().attr('data-src') ||
      $('meta[property="og:image"]').attr('content') ||
      ''
    const image = normalizeImageUrl(rawImage)

    // INSTALLMENTS: extract each span separately and reconstruct cleanly
    // HTML: <span class="js-installment-amount">10</span>
    //       <span>x de</span>
    //       <span class="js-installment-price">R$128,79</span>
    //       <span>sem juros</span>
    const amount = $('.js-installment-amount').first().text().trim()
    const value = $('.js-installment-price').first().text().trim()
    const noInterest = $('.installment-no-interest').length > 0 ? ' sem juros' : ''
    const installments = amount && value ? `${amount}x de ${value}${noInterest}` : ''

    return { title, price, originalPrice, image, installments }
  }

  return {}
}

export function buildWhatsAppMessage(product: Partial<ProductData>): string {
  const lines: string[] = []

  lines.push(`👉 *${product.title}*`)
  lines.push('')

  if (product.originalPrice) {
    lines.push(`❌ De R$ ${product.originalPrice}`)
  }

  lines.push(`💸 Por *R$ ${product.price}*`)
  lines.push('')

  if (product.installments) {
    lines.push(`💳 ${product.installments} 🤩`)
    lines.push('')
  }

  if (product.coupon) {
    lines.push(`🎟️ Use o Cupom: *${product.coupon.toUpperCase()}*`)
    lines.push('')
  }

  lines.push(`🔗 ${product.url}`)

  return lines.join('\n')
}

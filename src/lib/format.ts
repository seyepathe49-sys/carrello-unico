const money = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' })

export function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`
}

export function formatMoney(cents: number | null | undefined) {
  return money.format((cents || 0) / 100)
}

export function parsePrice(raw: string) {
  let e = String(raw || '').replace(/[^\d.,]/g, '')
  if (!/\d/.test(e)) return null
  const comma = e.lastIndexOf(',')
  const dot = e.lastIndexOf('.')
  let sep = -1
  if (comma >= 0 && dot >= 0) sep = Math.max(comma, dot)
  else {
    const mark = comma >= 0 ? ',' : dot >= 0 ? '.' : null
    if (mark) {
      const parts = e.split(mark).length - 1
      const decimals = e.length - e.lastIndexOf(mark) - 1
      if (parts === 1 && decimals !== 3) sep = e.lastIndexOf(mark)
    }
  }
  let whole = sep >= 0 ? e.slice(0, sep) : e
  let frac = sep >= 0 ? e.slice(sep + 1) : ''
  whole = whole.replace(/[.,]/g, '')
  frac = frac.replace(/[.,]/g, '').slice(0, 2).padEnd(2, '0')
  const cents = parseInt(whole || '0', 10) * 100 + parseInt(frac || '0', 10)
  return Number.isFinite(cents) ? cents : null
}

export function priceInputValue(cents: number | null | undefined) {
  return cents == null ? '' : (cents / 100).toFixed(2).replace('.', ',')
}

export function normalizeUrl(raw: string) {
  let e = String(raw || '').trim()
  if (!e) return null
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(e)) e = `https://${e}`
  try {
    const url = new URL(e)
    return !/^https?:$/.test(url.protocol) || !url.hostname.includes('.') ? null : url.href
  } catch {
    return null
  }
}

export function domainOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./i, '').replace(/^m\./i, '')
  } catch {
    return ''
  }
}

export function plural(n: number, one: string, many: string) {
  return n === 1 ? one : many
}

export function itemTotal(item: { priceCents?: number; qty?: number }) {
  return (item.priceCents || 0) * (item.qty || 1)
}

export function sumTotals(items: { priceCents?: number; qty?: number }[]) {
  return items.reduce((sum, item) => sum + itemTotal(item), 0)
}

export function sumQty(items: { qty?: number }[]) {
  return items.reduce((sum, item) => sum + (item.qty || 1), 0)
}

export function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

export function listIdsOf(item: { inLists?: Record<string, number | null> | null }) {
  return item && item.inLists && typeof item.inLists === 'object' ? Object.keys(item.inLists) : []
}

export function itemInList(item: { inLists?: Record<string, number | null> | null }, listId: string) {
  return listIdsOf(item).includes(listId)
}

export function orderInList(item: { inLists?: Record<string, number | null> }, listId: string) {
  return item.inLists ? item.inLists[listId] : undefined
}

export function itemsInList<T extends { inLists?: Record<string, number | null>; createdAt: number }>(items: T[], listId: string) {
  return items
    .filter((item) => itemInList(item, listId))
    .sort((a, b) => {
      const ao = orderInList(a, listId)
      const bo = orderInList(b, listId)
      const an = isFiniteNumber(ao)
      const bn = isFiniteNumber(bo)
      if (an && bn && ao !== bo) return (ao as number) - (bo as number)
      if (an !== bn) return an ? -1 : 1
      return a.createdAt - b.createdAt
    })
}

export function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
}

export function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || (window.navigator as Navigator & { standalone?: boolean }).standalone === true
}

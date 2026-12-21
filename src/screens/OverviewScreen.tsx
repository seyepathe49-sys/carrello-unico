import { formatMoney, plural, sumQty, sumTotals } from '@/lib/format'
import { domainOf, itemTotal } from '@/lib/format'
import { itemsInList } from '@/lib/format'
import { useStore } from '@/store'

export function OverviewScreen() {
  const { lists, items, pickList, setTab } = useStore()
  const bySite: Record<string, number> = {}
  items.forEach((item) => {
    const site = domainOf(item.url) || 'Senza sito'
    bySite[site] = (bySite[site] || 0) + itemTotal(item)
  })
  const sites = Object.keys(bySite).sort((a, b) => bySite[b] - bySite[a])

  return (
    <div>
      <header className="mb-4 flex items-center gap-3">
        <img src="/icons/logo.png" alt="" width={46} height={46} className="size-[46px] rounded-[14px]" />
        <div>
          <p className="text-[15px] font-medium text-[var(--muted-foreground)]">Tutte le liste</p>
          <h1 className="mt-0.5 text-[28px] leading-tight font-semibold tracking-tight">Panoramica</h1>
        </div>
      </header>
      <section className="mb-4 rounded-[28px] bg-neutral-900 p-5 text-white dark:bg-white dark:text-neutral-900">
        <p className="text-sm font-medium opacity-70">Totale di tutte le liste</p>
        <p className="mt-1 text-[40px] leading-none font-semibold tracking-tight">{formatMoney(sumTotals(items))}</p>
        <p className="mt-3 text-sm font-medium opacity-70">
          {lists.length} {plural(lists.length, 'lista', 'liste')} · {sumQty(items)} {plural(sumQty(items), 'articolo', 'articoli')}
        </p>
      </section>
      <section className="mb-4 rounded-[22px] bg-[var(--surface)] px-4">
        <h2 className="pt-3 text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">Liste</h2>
        {lists.map((list) => {
          const listItems = itemsInList(items, list.id)
          return (
            <button
              key={list.id}
              type="button"
              className="flex w-full items-center gap-3 border-b border-[var(--border)] py-3.5 text-left last:border-b-0"
              onClick={() => {
                void pickList(list.id)
                setTab('list')
              }}
            >
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{list.name}</span>
                <span className="text-[13px] text-[var(--muted-foreground)]">
                  {listItems.length} {plural(listItems.length, 'articolo', 'articoli')}
                </span>
              </span>
              <span className="font-semibold">{formatMoney(sumTotals(listItems))}</span>
            </button>
          )
        })}
      </section>
      {sites.length ? (
        <section className="rounded-[22px] bg-[var(--surface)] px-4">
          <h2 className="pt-3 text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">Per sito</h2>
          {sites.map((site) => (
            <div key={site} className="flex items-center justify-between gap-3 border-b border-[var(--border)] py-3.5 last:border-b-0">
              <p className="font-semibold">{site}</p>
              <p className="font-semibold">{formatMoney(bySite[site])}</p>
            </div>
          ))}
        </section>
      ) : null}
    </div>
  )
}

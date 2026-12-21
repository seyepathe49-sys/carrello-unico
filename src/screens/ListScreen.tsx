import { Add01Icon, MoreHorizontalIcon, ShoppingBag01Icon } from '@hugeicons/core-free-icons'
import { GlassButton, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Icon } from '@/components/Icon'
import { ItemCard } from '@/components/ItemCard'
import { ReorderList } from '@/components/ReorderList'
import { domainOf, formatMoney, isIos, isStandalone, plural, sumQty, sumTotals } from '@/lib/format'
import { useStore } from '@/store'
import type { ItemRecord } from '@/lib/types'

export function ListScreen({
  onAddItem,
  onEditItem,
  onDeleteItem,
  onItemLists,
  onAddList,
  onRenameList,
  onDeleteList,
}: {
  onAddItem: () => void
  onEditItem: (item: ItemRecord) => void
  onDeleteItem: (item: ItemRecord) => void
  onItemLists: (item: ItemRecord) => void
  onAddList: () => void
  onRenameList: () => void
  onDeleteList: () => void
}) {
  const store = useStore()
  const list = store.currentList
  const items = store.listItems
  const total = sumTotals(items)
  const qty = sumQty(items)
  const accent = store.theme === 'dark' ? '#f5f5f7' : '#1d1d1f'

  if (store.reorder && items.length > 1) return <ReorderList />

  const grouped = (() => {
    const map: Record<string, ItemRecord[]> = {}
    items.forEach((item) => {
      const site = domainOf(item.url) || 'Senza sito'
      map[site] = map[site] || []
      map[site].push(item)
    })
    return Object.keys(map)
      .sort((a, b) => sumTotals(map[b]) - sumTotals(map[a]))
      .map((site) => ({ site, items: map[site] }))
  })()

  return (
    <div>
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <img src="/icons/logo.png" alt="" width={46} height={46} className="size-[46px] rounded-[14px]" />
          <div className="min-w-0">
            <p className="text-[15px] font-medium text-[var(--muted-foreground)]">Ciao Pathe</p>
            <h1 className="mt-0.5 truncate text-[28px] leading-tight font-semibold tracking-tight">{list?.name}</h1>
          </div>
        </div>
        <GlassDropdownMenu>
          <GlassDropdownMenuTrigger aria-label="Opzioni lista" className="w-10 px-0">
            <Icon icon={MoreHorizontalIcon} />
          </GlassDropdownMenuTrigger>
          <GlassDropdownMenuContent>
            <GlassDropdownMenuItem onSelect={onRenameList}>Rinomina lista</GlassDropdownMenuItem>
            <GlassDropdownMenuItem onSelect={onAddList}>Nuova lista</GlassDropdownMenuItem>
            <GlassDropdownMenuSeparator />
            <GlassDropdownMenuItem destructive onSelect={onDeleteList}>
              Elimina lista
            </GlassDropdownMenuItem>
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </header>

      {!store.installHidden && !isStandalone() ? (
        <div className="mb-4 flex items-start gap-3 rounded-[22px] bg-neutral-900 p-4 text-white dark:bg-white dark:text-neutral-900">
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{isIos() ? 'Aggiungi alla Home' : 'Installa l\'app'}</p>
            <p className="mt-1 text-sm opacity-80">
              {isIos()
                ? 'In Safari tocca il tasto Condividi (il quadrato con la freccia), poi “Aggiungi alla schermata Home”.'
                : 'Aggiungila alla Home per aprirla come una vera app.'}
            </p>
            {!isIos() && store.deferredInstall ? (
              <div className="mt-3">
                <GlassButton size="md" material="tinted" className="bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white" onClick={() => void store.promptInstall()}>
                  Installa
                </GlassButton>
              </div>
            ) : null}
          </div>
          <GlassButton size="sm" aria-label="Chiudi" className="w-8 !px-0" onClick={() => void store.hideInstall()}>
            ×
          </GlassButton>
        </div>
      ) : null}

      <div className="mb-4 flex flex-col gap-3">
        {store.lists.length <= 5 ? (
          <GlassTabs
            aria-label="Le mie liste"
            size="lg"
            className="w-full"
            value={store.current}
            onValueChange={(id) => void store.pickList(id)}
            options={store.lists.map((entry) => ({
              value: entry.id,
              label: `${entry.name} (${store.items.filter((item) => item.inLists?.[entry.id] != null).length})`,
            }))}
          />
        ) : (
          <GlassSelect
            label="Lista"
            className="w-full"
            value={store.current}
            onValueChange={(id) => {
              if (id) void store.pickList(id)
            }}
            options={store.lists.map((entry) => ({ value: entry.id, label: entry.name }))}
          />
        )}
        <div className="flex justify-end">
          <GlassButton size={store.lists.length <= 5 ? 'lg' : 'lg'} icon={<Icon icon={Add01Icon} />} iconPosition="start" onClick={onAddList}>
            Nuova
          </GlassButton>
        </div>
      </div>

      <section className="mb-4 rounded-[28px] bg-neutral-900 p-5 text-white dark:bg-white dark:text-neutral-900">
        <p className="text-sm font-medium opacity-70">Totale della lista</p>
        <p className="mt-1 text-[40px] leading-none font-semibold tracking-tight">{formatMoney(total)}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium opacity-70">
            {qty} {plural(qty, 'articolo', 'articoli')}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {items.length > 1 ? (
              <GlassButton size="md" material="tinted" className="bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white" onClick={() => store.setReorder(true)}>
                Riordina
              </GlassButton>
            ) : null}
            <Switch
              label="Per sito"
              checked={store.group}
              onChange={(value) => void store.toggleGroup(value)}
              color={accent}
              theme={store.theme === 'dark' ? 'light' : 'dark'}
            />
          </div>
        </div>
      </section>

      {!items.length ? (
        <div className="px-4 py-10 text-center">
          <div className="mx-auto mb-4 grid size-24 place-items-center rounded-full bg-[var(--stage)] text-[var(--muted-foreground)]">
            <Icon icon={ShoppingBag01Icon} />
          </div>
          <h2 className="text-[22px] font-semibold">Lista vuota</h2>
          <p className="mt-1 mb-4 text-[var(--muted-foreground)]">Aggiungi il primo articolo: incolla il link, scrivi il prezzo e fai una foto.</p>
          <GlassButton size="lg" material="tinted" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" icon={<Icon icon={Add01Icon} />} iconPosition="start" onClick={onAddItem}>
            Aggiungi articolo
          </GlassButton>
        </div>
      ) : store.group ? (
        grouped.map((group) => (
          <section key={group.site} className="mb-4">
            <div className="mb-2 flex items-baseline justify-between gap-3 px-1">
              <h2 className="text-lg font-semibold">{group.site}</h2>
              <p className="font-semibold">{formatMoney(sumTotals(group.items))}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {group.items.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  listsCount={store.lists.length}
                  onEdit={() => onEditItem(item)}
                  onDelete={() => onDeleteItem(item)}
                  onLists={() => onItemLists(item)}
                />
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              listsCount={store.lists.length}
              onEdit={() => onEditItem(item)}
              onDelete={() => onDeleteItem(item)}
              onLists={() => onItemLists(item)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

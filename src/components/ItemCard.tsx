import {
  CheckListIcon,
  Delete02Icon,
  Globe02Icon,
  Image01Icon,
  PencilEdit01Icon,
} from '@hugeicons/core-free-icons'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass'
import { Icon } from '@/components/Icon'
import { domainOf, formatMoney, itemTotal, listIdsOf } from '@/lib/format'
import { usePhotoUrl } from '@/store'
import type { ItemRecord } from '@/lib/types'

export function ItemCard({
  item,
  listsCount,
  onEdit,
  onDelete,
  onLists,
}: {
  item: ItemRecord
  listsCount: number
  onEdit: () => void
  onDelete: () => void
  onLists: () => void
}) {
  const photo = usePhotoUrl(item.photo)
  const site = domainOf(item.url)
  const title = item.name || site || 'Articolo'
  const body = (
    <>
      <span className="relative block aspect-square overflow-hidden rounded-2xl bg-[var(--stage)]">
        {photo ? (
          <img src={photo} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <span className="grid h-full place-items-center text-[var(--faint)]">
            <Icon icon={Image01Icon} />
          </span>
        )}
        {item.qty > 1 ? (
          <span className="absolute bottom-2 left-2 rounded-full bg-neutral-900 px-2.5 py-1 text-xs font-semibold text-white dark:bg-white dark:text-neutral-900">
            ×{item.qty}
          </span>
        ) : null}
        {listIdsOf(item).length > 1 ? (
          <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-900 dark:bg-neutral-900/90 dark:text-white">
            in {listIdsOf(item).length} liste
          </span>
        ) : null}
      </span>
      <span className="mt-2 block min-h-[2.4em] text-[15px] leading-tight font-semibold text-[var(--foreground)]">
        {title}
      </span>
      <span className="mt-1 flex items-center gap-1 text-[13px] font-medium text-[var(--muted-foreground)]">
        <span className="inline-flex size-3.5">
          <Icon icon={Globe02Icon} />
        </span>
        <span className="truncate">{site}</span>
      </span>
      <span className="mt-1.5 text-[17px] font-bold tracking-tight">
        {formatMoney(item.priceCents)}
        {item.qty > 1 ? <small className="ml-1 text-xs font-semibold text-[var(--muted-foreground)]">{formatMoney(itemTotal(item))} tot.</small> : null}
      </span>
    </>
  )

  return (
    <article className="flex flex-col rounded-[22px] bg-[var(--surface)] p-2 pb-3" data-id={item.id}>
      {item.url ? (
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="block text-inherit no-underline">
          {body}
        </a>
      ) : (
        body
      )}
      <div className="mt-2 flex justify-end">
        <GlassButtonGroup size="sm" aria-label={`Azioni per ${title}`} className="dark:bg-neutral-800 dark:text-white">
          <GlassButtonGroupItem aria-label="Modifica" onClick={onEdit}>
            <Icon icon={PencilEdit01Icon} />
          </GlassButtonGroupItem>
          {listsCount > 1 ? (
            <>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem aria-label="Aggiungi ad altre liste" onClick={onLists}>
                <Icon icon={CheckListIcon} />
              </GlassButtonGroupItem>
            </>
          ) : null}
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem aria-label="Elimina" onClick={onDelete}>
            <Icon icon={Delete02Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>
    </article>
  )
}

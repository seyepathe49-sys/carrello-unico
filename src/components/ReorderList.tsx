import { ArrowDown01Icon, ArrowUp01Icon, Image01Icon, Menu02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef } from 'react'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass'
import { Icon } from '@/components/Icon'
import { domainOf, formatMoney } from '@/lib/format'
import { usePhotoUrl, useStore } from '@/store'
import type { ItemRecord } from '@/lib/types'

function ReorderRow({
  item,
  index,
  total,
}: {
  item: ItemRecord
  index: number
  total: number
}) {
  const { moveItem } = useStore()
  const photo = usePhotoUrl(item.photo)
  const site = domainOf(item.url)
  const title = item.name || site || 'Articolo'
  return (
    <div className="rcard flex items-center gap-2 rounded-[22px] bg-[var(--surface)] px-1 py-2" data-id={item.id}>
      <button type="button" className="rhandle grid h-14 w-12 shrink-0 place-items-center text-[var(--foreground)]" aria-label={`Trascina per spostare ${title}`}>
        <Icon icon={Menu02Icon} />
      </button>
      <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-[var(--stage)] text-[var(--faint)]">
        {photo ? <img src={photo} alt="" className="h-full w-full object-cover" /> : <Icon icon={Image01Icon} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold">{title}</span>
        <span className="block truncate text-[13px] text-[var(--muted-foreground)]">
          {site}
          {site ? ' · ' : ''}
          {formatMoney(item.priceCents)}
        </span>
      </span>
      <GlassButtonGroup size="sm" orientation="vertical" aria-label={`Sposta ${title}`} className="dark:bg-neutral-800 dark:text-white">
        <GlassButtonGroupItem aria-label="Sposta su" disabled={index === 0} onClick={() => void moveItem(item.id, -1)}>
          <Icon icon={ArrowUp01Icon} />
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem aria-label="Sposta giù" disabled={index === total - 1} onClick={() => void moveItem(item.id, 1)}>
          <Icon icon={ArrowDown01Icon} />
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
  )
}

export function ReorderList() {
  const { currentList, listItems, reorderItems, setReorder } = useStore()
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = listRef.current
    if (!root) return
    let drag: {
      card: HTMLElement
      list: HTMLElement
      id: number
      handle: HTMLElement
      startY: number
      y: number
      shift: number
      moved: boolean
    } | null = null
    let frame = 0

    const onMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return
      if (event.cancelable) event.preventDefault()
      drag.y = event.clientY
    }
    const onTouch = (event: TouchEvent) => {
      if (drag && event.cancelable) event.preventDefault()
    }
    const tick = () => {
      if (!drag) return
      const top = 90
      const bottom = window.innerHeight - 90
      let delta = 0
      if (drag.y < top) delta = -Math.ceil((top - drag.y) / 6)
      else if (drag.y > bottom) delta = Math.ceil((drag.y - bottom) / 6)
      if (delta) {
        const before = window.scrollY
        window.scrollBy(0, Math.max(-18, Math.min(18, delta)))
        drag.shift += window.scrollY - before
      }
      drag.card.style.transform = `translateY(${drag.y - drag.startY + drag.shift}px)`
      const cards = [...drag.list.querySelectorAll<HTMLElement>('.rcard')]
      const index = cards.indexOf(drag.card)
      let next = index
      for (let i = index - 1; i >= 0; i--) {
        const box = cards[i].getBoundingClientRect()
        if (drag.y < box.top + box.height / 2) next = i
        else break
      }
      if (next === index) {
        for (let i = index + 1; i < cards.length; i++) {
          const box = cards[i].getBoundingClientRect()
          if (drag.y > box.top + box.height / 2) next = i
          else break
        }
      }
      if (next !== index) {
        const before = drag.card.getBoundingClientRect().top - (drag.y - drag.startY + drag.shift)
        if (next < index) drag.list.insertBefore(drag.card, cards[next])
        else drag.list.insertBefore(drag.card, cards[next].nextSibling)
        const after = drag.card.getBoundingClientRect().top - (drag.y - drag.startY + drag.shift)
        drag.shift += before - after
        drag.card.style.transform = `translateY(${drag.y - drag.startY + drag.shift}px)`
        drag.moved = true
      }
      frame = requestAnimationFrame(tick)
    }
    const stop = async (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return
      const current = drag
      drag = null
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', stop)
      document.removeEventListener('pointercancel', stop)
      document.removeEventListener('touchmove', onTouch)
      try {
        current.handle.releasePointerCapture(current.id)
      } catch {
        /* ignore */
      }
      current.card.style.transform = ''
      if (!current.moved) return
      const ids = [...current.list.querySelectorAll<HTMLElement>('.rcard')].map((card) => card.dataset.id || '')
      try {
        await reorderItems(ids)
      } catch (error) {
        console.error(error)
      }
    }
    const start = (event: PointerEvent) => {
      if (drag || (event.pointerType === 'mouse' && event.button !== 0)) return
      const handle = event.currentTarget as HTMLElement
      const card = handle.closest('.rcard') as HTMLElement | null
      const list = card?.parentElement
      if (!card || !list) return
      event.preventDefault()
      try {
        handle.setPointerCapture(event.pointerId)
      } catch {
        /* ignore */
      }
      drag = { card, list, id: event.pointerId, handle, startY: event.clientY, y: event.clientY, shift: 0, moved: false }
      document.addEventListener('pointermove', onMove, { passive: false })
      document.addEventListener('pointerup', stop)
      document.addEventListener('pointercancel', stop)
      document.addEventListener('touchmove', onTouch, { passive: false })
      frame = requestAnimationFrame(tick)
    }

    const handles = [...root.querySelectorAll<HTMLElement>('.rhandle')]
    handles.forEach((handle) => {
      handle.addEventListener('pointerdown', start)
      handle.addEventListener('contextmenu', (event) => event.preventDefault())
    })
    return () => {
      handles.forEach((handle) => handle.removeEventListener('pointerdown', start))
    }
  }, [listItems, reorderItems])

  return (
    <div>
      <header className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-medium text-[var(--muted-foreground)]">Riordina</p>
          <h1 className="mt-0.5 text-[28px] leading-tight font-semibold tracking-tight">{currentList?.name}</h1>
        </div>
        <GlassButton size="md" material="tinted" className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" onClick={() => setReorder(false)}>
          Fine
        </GlassButton>
      </header>
      <p className="mb-3 text-sm text-[var(--muted-foreground)]">Tieni premuto il tasto con le due linee e trascina l’articolo, oppure usa le frecce. L’ordine viene salvato subito.</p>
      <div ref={listRef} className="flex flex-col gap-2.5">
        {listItems.map((item, index) => (
          <ReorderRow key={item.id} item={item} index={index} total={listItems.length} />
        ))}
      </div>
    </div>
  )
}

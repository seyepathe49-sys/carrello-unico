import { useEffect, useState } from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog'
import { domainOf, listIdsOf } from '@/lib/format'
import { useStore } from '@/store'
import type { ItemRecord } from '@/lib/types'

export function ItemListsDialog({
  item,
  onOpenChange,
}: {
  item: ItemRecord | null
  onOpenChange: (open: boolean) => void
}) {
  const { lists, theme, setItemLists } = useStore()
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [error, setError] = useState('')
  const accent = theme === 'dark' ? '#f5f5f7' : '#1d1d1f'

  useEffect(() => {
    if (item) {
      setSelected(new Set(listIdsOf(item)))
      setError('')
    }
  }, [item])

  return (
    <GlassDialog open={!!item} onOpenChange={onOpenChange}>
      <GlassDialogContent>
        <GlassDialogTitle>In Quali Liste?</GlassDialogTitle>
        <GlassDialogDescription>
          {item ? `${item.name || domainOf(item.url) || 'Articolo'}: scegli le liste in cui vuoi questo articolo.` : ''}
        </GlassDialogDescription>
        <div className="flex min-h-0 max-h-[40dvh] flex-col gap-2 overflow-y-auto">
          {lists.map((list) => (
            <Checkbox
              key={list.id}
              label={list.name}
              checked={selected.has(list.id)}
              color={accent}
              theme={theme}
              onChange={(checked) => {
                setSelected((prev) => {
                  const next = new Set(prev)
                  if (checked) next.add(list.id)
                  else next.delete(list.id)
                  return next
                })
              }}
            />
          ))}
        </div>
        {error ? <p className="text-[13px] text-neutral-600">{error}</p> : null}
        <GlassDialogFooter>
          <GlassDialogClose>Annulla</GlassDialogClose>
            <GlassDialogClose
            variant="solid"
            action={async () => {
              if (!item) throw new Error('missing')
              if (!selected.size) {
                setError('Scegli almeno una lista.')
                throw new Error('lists')
              }
              await setItemLists(item, [...selected])
            }}
          >
            Salva
          </GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  )
}

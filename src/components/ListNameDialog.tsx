import { Field, FieldLabel } from '@ui-sdk/react/field'
import { useEffect, useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog'
import { useStore } from '@/store'
import type { ListRecord } from '@/lib/types'

export function ListNameDialog({
  open,
  list,
  onOpenChange,
}: {
  open: boolean
  list: ListRecord | null
  onOpenChange: (open: boolean) => void
}) {
  const { createList, renameList } = useStore()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setName(list?.name || '')
      setError('')
    }
  }, [open, list])

  return (
    <GlassDialog open={open} onOpenChange={onOpenChange}>
      <GlassDialogContent>
        <GlassDialogTitle>{list ? 'Rinomina Lista' : 'Nuova Lista'}</GlassDialogTitle>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <Field name="list-name">
            <FieldLabel className="mb-2 block px-1 text-sm font-medium">Nome della lista</FieldLabel>
            <GlassInput
              size="lg"
              required
              maxLength={40}
              autoComplete="off"
              placeholder="Per esempio: Casa, Regali"
              value={name}
              onValueChange={setName}
              clearLabel="Cancella"
              className="w-full"
            />
            {error ? <p className="mt-1 px-1 text-[13px] text-neutral-600 dark:text-neutral-300">{error}</p> : null}
          </Field>
          <GlassDialogFooter>
            <GlassDialogClose>Annulla</GlassDialogClose>
            <GlassDialogClose
              variant="solid"
              action={async () => {
                const next = name.trim()
                if (!next) {
                  setError('Scrivi un nome per la lista.')
                  throw new Error('name')
                }
                if (list) await renameList(list.id, next)
                else await createList(next)
              }}
            >
              Salva
            </GlassDialogClose>
          </GlassDialogFooter>
        </form>
      </GlassDialogContent>
    </GlassDialog>
  )
}

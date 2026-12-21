import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Camera01Icon, Image01Icon, MinusSignIcon, Add01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupText } from '@/components/liquid-glass'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { Icon } from '@/components/Icon'
import { normalizeUrl, parsePrice, priceInputValue, uid } from '@/lib/format'
import { compressPhoto } from '@/lib/photo'
import { usePhotoUrl, useStore } from '@/store'
import type { ItemRecord } from '@/lib/types'
import { toast } from '@/components/liquid-glass/glass-toast'

export function ItemDialog({
  open,
  item,
  onOpenChange,
}: {
  open: boolean
  item: ItemRecord | null
  onOpenChange: (open: boolean) => void
}) {
  const { lists, current, theme, saveItem } = useStore()
  const [url, setUrl] = useState('')
  const [price, setPrice] = useState('')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [qty, setQty] = useState(1)
  const [photo, setPhoto] = useState<Blob | null>(null)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [urlError, setUrlError] = useState('')
  const [priceError, setPriceError] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [listError, setListError] = useState('')
  const cameraRef = useRef<HTMLInputElement>(null)
  const galleryRef = useRef<HTMLInputElement>(null)
  const preview = usePhotoUrl(photo)
  const accent = theme === 'dark' ? '#f5f5f7' : '#1d1d1f'

  useEffect(() => {
    if (!open) return
    setUrl(item?.url || '')
    setPrice(item ? priceInputValue(item.priceCents) : '')
    setName(item?.name || '')
    setNote(item?.note || '')
    setQty(item?.qty || 1)
    setPhoto(item?.photo || null)
    setSelected(new Set(item ? Object.keys(item.inLists) : [current]))
    setUrlError('')
    setPriceError('')
    setPhotoError('')
    setListError('')
  }, [open, item, current])

  const onFile = async (file: File | undefined) => {
    if (!file) return
    setPhotoError('')
    try {
      setPhoto(await compressPhoto(file))
    } catch {
      setPhotoError('Non riesco a leggere questa foto. Prova con un’altra.')
    }
  }

  const submit = async () => {
    const nextUrl = normalizeUrl(url)
    const nextPrice = parsePrice(price)
    let ok = true
    setUrlError('')
    setPriceError('')
    setListError('')
    if (!nextUrl) {
      ok = false
      setUrlError('Inserisci un link valido, per esempio amazon.it/…')
    }
    if (nextPrice === null) {
      ok = false
      setPriceError('Scrivi il prezzo, per esempio 19,99')
    }
    if (!selected.size) {
      ok = false
      setListError('Scegli almeno una lista.')
    }
    if (!ok || !nextUrl || nextPrice === null) return false
    const next: ItemRecord = {
      ...(item || { id: uid(), createdAt: Date.now(), inLists: {} }),
      url: nextUrl,
      priceCents: nextPrice,
      qty,
      name: name.trim(),
      note: note.trim(),
      photo,
      inLists: { ...(item?.inLists || {}) },
    }
    try {
      await saveItem(next, [...selected], !item)
      return true
    } catch {
      toast.error('Non riesco a salvare: memoria piena?')
      return false
    }
  }

  return (
    <GlassDialog open={open} onOpenChange={onOpenChange}>
      <GlassDialogContent>
        <GlassDialogTitle>{item ? 'Modifica Articolo' : 'Nuovo Articolo'}</GlassDialogTitle>
        <form
          className="flex min-h-0 flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <div className="min-h-0 max-h-[58dvh] overflow-y-auto pr-1">
            <div className="flex flex-col gap-3 pb-2">
              <Field name="url" invalid={!!urlError}>
                <FieldLabel className="mb-2 block px-1 text-sm font-medium">Link del prodotto</FieldLabel>
                <GlassInput
                  size="lg"
                  type="text"
                  inputMode="url"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="Incolla il link (es. amazon.it/...)"
                  value={url}
                  onValueChange={setUrl}
                  clearLabel="Cancella"
                  className="w-full"
                />
                {urlError ? <p className="mt-1 px-1 text-[13px] text-neutral-600 dark:text-neutral-300">{urlError}</p> : null}
              </Field>
              <div className="grid grid-cols-[1.4fr_1fr] gap-3">
                <Field name="price" invalid={!!priceError}>
                  <FieldLabel className="mb-2 block px-1 text-sm font-medium">Prezzo (€)</FieldLabel>
                  <GlassInput
                    size="lg"
                    inputMode="decimal"
                    placeholder="19,99"
                    autoComplete="off"
                    value={price}
                    onValueChange={setPrice}
                    clearLabel="Cancella"
                    className="w-full"
                  />
                  {priceError ? <p className="mt-1 px-1 text-[13px] text-neutral-600 dark:text-neutral-300">{priceError}</p> : null}
                </Field>
                <div>
                  <p className="mb-2 px-1 text-sm font-medium">Quantità</p>
                  <GlassButtonGroup size="lg" aria-label="Quantità" className="w-full justify-between">
                    <GlassButtonGroupItem aria-label="Meno" onClick={() => setQty((value) => Math.max(1, value - 1))}>
                      <Icon icon={MinusSignIcon} />
                    </GlassButtonGroupItem>
                    <GlassButtonGroupText>{qty}</GlassButtonGroupText>
                    <GlassButtonGroupItem aria-label="Più" onClick={() => setQty((value) => Math.min(99, value + 1))}>
                      <Icon icon={Add01Icon} />
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>
                </div>
              </div>
              <Field name="name">
                <FieldLabel className="mb-2 block px-1 text-sm font-medium">
                  Nome <span className="font-normal text-[var(--muted-foreground)]">(facoltativo)</span>
                </FieldLabel>
                <GlassInput
                  size="lg"
                  maxLength={120}
                  placeholder="Per esempio: Scarpe da corsa"
                  autoComplete="off"
                  value={name}
                  onValueChange={setName}
                  clearLabel="Cancella"
                  className="w-full"
                />
              </Field>
              <label className="block">
                <span className="mb-2 block px-1 text-sm font-medium">
                  Note <span className="font-normal text-[var(--muted-foreground)]">(facoltative)</span>
                </span>
                <textarea
                  value={note}
                  maxLength={500}
                  placeholder="Taglia, colore, idee…"
                  onChange={(event) => setNote(event.target.value)}
                  className="min-h-[84px] w-full resize-none rounded-[18px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[15px] outline-none"
                />
              </label>
              <div>
                <p className="mb-2 px-1 text-sm font-medium">Foto</p>
                <div className="flex gap-3">
                  <div className="grid size-28 shrink-0 place-items-center overflow-hidden rounded-[20px] bg-[var(--stage)] text-[var(--faint)]">
                    {preview ? <img src={preview} alt="Anteprima" className="h-full w-full object-cover" /> : <Icon icon={Image01Icon} />}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
                    <GlassButton size="md" material="tinted" className="w-full bg-white dark:bg-neutral-800" icon={<Icon icon={Camera01Icon} />} iconPosition="start" onClick={() => cameraRef.current?.click()}>
                      Scatta foto
                    </GlassButton>
                    <GlassButton size="md" material="tinted" className="w-full bg-white dark:bg-neutral-800" icon={<Icon icon={Image01Icon} />} iconPosition="start" onClick={() => galleryRef.current?.click()}>
                      Dalla galleria
                    </GlassButton>
                    {photo ? (
                      <GlassButton size="sm" onClick={() => setPhoto(null)}>
                        Togli foto
                      </GlassButton>
                    ) : null}
                  </div>
                </div>
                {photoError ? <p className="mt-1 px-1 text-[13px] text-neutral-600">{photoError}</p> : null}
                <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ''; void onFile(file) }} />
                <input ref={galleryRef} type="file" accept="image/*" hidden onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ''; void onFile(file) }} />
              </div>
              {lists.length > 1 ? (
                <div>
                  <p className="mb-2 px-1 text-sm font-medium">In quali liste?</p>
                  <div className="flex flex-col gap-2">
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
                  {listError ? <p className="mt-1 px-1 text-[13px] text-neutral-600">{listError}</p> : null}
                </div>
              ) : null}
            </div>
          </div>
          <GlassDialogFooter>
            <GlassDialogClose>Annulla</GlassDialogClose>
            <GlassDialogClose
              variant="solid"
              action={async () => {
                const ok = await submit()
                if (!ok) throw new Error('invalid')
              }}
            >
              {item ? 'Salva modifiche' : 'Aggiungi alla lista'}
            </GlassDialogClose>
          </GlassDialogFooter>
        </form>
      </GlassDialogContent>
    </GlassDialog>
  )
}

import { Add01Icon, Delete02Icon, Download01Icon, PencilEdit01Icon, Share01Icon, Upload01Icon } from '@hugeicons/core-free-icons'
import { useRef } from 'react'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Icon } from '@/components/Icon'
import { isStandalone, itemsInList, plural } from '@/lib/format'
import { useStore } from '@/store'

export function SettingsScreen({
  onAddList,
  onRenameList,
  onDeleteList,
  onImportAsk,
}: {
  onAddList: () => void
  onRenameList: (id: string) => void
  onDeleteList: (id: string) => void
  onImportAsk: (file: File) => void
}) {
  const store = useStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const canShare = typeof navigator.share === 'function'
  const accent = store.theme === 'dark' ? '#f5f5f7' : '#1d1d1f'
  const persistLabel = store.persisted === true ? 'Attiva' : store.persisted === false ? 'Non garantita' : 'Non disponibile'

  return (
    <div>
      <header className="mb-4 flex items-center gap-3">
        <img src="/icons/logo.png" alt="" width={46} height={46} className="size-[46px] rounded-[14px]" />
        <div>
          <p className="text-[15px] font-medium text-[var(--muted-foreground)]">Carrello Unico</p>
          <h1 className="mt-0.5 text-[28px] leading-tight font-semibold tracking-tight">Impostazioni</h1>
        </div>
      </header>

      <section className="mb-4 rounded-[22px] bg-[var(--surface)] px-4 pb-4">
        <h2 className="pt-3 text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">Le mie liste</h2>
        {store.lists.map((list) => (
          <div key={list.id} className="flex items-center gap-3 border-b border-[var(--border)] py-3 last:border-b-0">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{list.name}</p>
              <p className="text-[13px] text-[var(--muted-foreground)]">
                {itemsInList(store.items, list.id).length} {plural(itemsInList(store.items, list.id).length, 'articolo', 'articoli')}
              </p>
            </div>
            <GlassButtonGroup size="sm" aria-label={`Azioni per ${list.name}`} className="dark:bg-neutral-800 dark:text-white">
              <GlassButtonGroupItem aria-label="Rinomina" onClick={() => onRenameList(list.id)}>
                <Icon icon={PencilEdit01Icon} />
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem aria-label="Elimina lista" onClick={() => onDeleteList(list.id)}>
                <Icon icon={Delete02Icon} />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>
        ))}
        <div className="pt-3">
          <GlassButton size="md" icon={<Icon icon={Add01Icon} />} iconPosition="start" onClick={onAddList}>
            Nuova lista
          </GlassButton>
        </div>
      </section>

      <section className="mb-4 rounded-[22px] bg-[var(--surface)] px-4 py-4">
        <h2 className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">Aspetto</h2>
        <div className="mt-3">
          <Switch
            label="Tema scuro"
            description="Passa tra chiaro e scuro."
            checked={store.theme === 'dark'}
            onChange={(value) => store.setTheme(value ? 'dark' : 'light')}
            color={accent}
            theme={store.theme}
          />
        </div>
      </section>

      <section className="mb-4 rounded-[22px] bg-[var(--surface)] px-4 py-4">
        <h2 className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">Backup</h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
          I tuoi dati sono salvati <b className="text-[var(--foreground)]">solo su questo telefono</b>. Salva un backup ogni tanto: se cambi telefono o cancelli i dati del browser, potrai ripristinare tutto da questo file (foto comprese).
        </p>
        <div className="mt-3 flex flex-col gap-2">
          <GlassButton size="lg" material="tinted" className="w-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" icon={<Icon icon={Download01Icon} />} iconPosition="start" onClick={() => void store.exportBackup(false)}>
            Salva backup
          </GlassButton>
          {canShare ? (
            <GlassButton size="lg" className="w-full" icon={<Icon icon={Share01Icon} />} iconPosition="start" onClick={() => void store.exportBackup(true)}>
              Condividi backup
            </GlassButton>
          ) : null}
          <GlassButton size="lg" className="w-full" icon={<Icon icon={Upload01Icon} />} iconPosition="start" onClick={() => fileRef.current?.click()}>
            Ripristina da backup
          </GlassButton>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0]
              event.target.value = ''
              if (file) onImportAsk(file)
            }}
          />
        </div>
      </section>

      <section className="mb-4 rounded-[22px] bg-[var(--surface)] px-4 py-4">
        <h2 className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">Informazioni</h2>
        <div className="mt-2 flex items-center justify-between gap-3 border-b border-[var(--border)] py-3">
          <div>
            <p className="font-semibold">Memoria protetta</p>
            <p className="text-[13px] text-[var(--muted-foreground)]">Chiede al telefono di non cancellare i dati.</p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--muted)] px-2.5 py-1 text-xs font-semibold">{persistLabel}</span>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <p className="font-semibold">Articoli salvati</p>
          <p className="font-semibold">{store.items.length}</p>
        </div>
        <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
          Nessun account, nessun server: niente viene inviato a nessuno. Questa app non permette di comprare, serve solo a raccogliere le cose che vuoi.
          <br />
          <br />
          <b className="text-[var(--foreground)]">Su iPhone:</b> se non usi l'app per molte settimane Safari potrebbe cancellare i dati dei siti, per questo conviene aggiungerla alla Home e fare un backup ogni tanto.
        </p>
      </section>

      {!isStandalone() ? (
        <section className="rounded-[22px] bg-[var(--surface)] px-4 py-4">
          <h2 className="text-xs font-semibold tracking-wide text-[var(--muted-foreground)] uppercase">Aggiungi alla Home</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            <b className="text-[var(--foreground)]">iPhone (Safari):</b> tocca Condividi, poi “Aggiungi alla schermata Home”.
            <br />
            <b className="text-[var(--foreground)]">Android (Chrome):</b> tocca i tre puntini, poi “Installa app” o “Aggiungi a schermata Home”.
          </p>
        </section>
      ) : null}
    </div>
  )
}

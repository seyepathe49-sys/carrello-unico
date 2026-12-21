import { Add01Icon } from '@hugeicons/core-free-icons'
import { useMemo, useState } from 'react'
import { GlassButton, GlassTabs } from '@/components/liquid-glass'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import {
  createAlertDialogController,
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog'
import { Icon } from '@/components/Icon'
import { ItemDialog } from '@/components/ItemDialog'
import { ItemListsDialog } from '@/components/ItemListsDialog'
import { ListNameDialog } from '@/components/ListNameDialog'
import { domainOf, itemsInList, listIdsOf } from '@/lib/format'
import { ListScreen } from '@/screens/ListScreen'
import { OverviewScreen } from '@/screens/OverviewScreen'
import { SettingsScreen } from '@/screens/SettingsScreen'
import { StoreProvider, useStore } from '@/store'
import type { ItemRecord, ListRecord } from '@/lib/types'

function Shell() {
  const store = useStore()
  const [listDialog, setListDialog] = useState<{ open: boolean; list: ListRecord | null }>({ open: false, list: null })
  const [itemDialog, setItemDialog] = useState<{ open: boolean; item: ItemRecord | null }>({ open: false, item: null })
  const [listsItem, setListsItem] = useState<ItemRecord | null>(null)
  const [pendingImport, setPendingImport] = useState<File | null>(null)
  const [askDeleteList] = useState(() => createAlertDialogController())
  const [askDeleteItem] = useState(() => createAlertDialogController())
  const [askImport] = useState(() => createAlertDialogController())
  const [askRemove] = useState(() => createAlertDialogController())
  const [deleteListTarget, setDeleteListTarget] = useState<ListRecord | null>(null)
  const [deleteItemTarget, setDeleteItemTarget] = useState<ItemRecord | null>(null)

  const deleteListMessage = useMemo(() => {
    if (!deleteListTarget) return ''
    const inList = itemsInList(store.items, deleteListTarget.id)
    const exclusive = inList.filter((item) => listIdsOf(item).length === 1)
    const shared = inList.length - exclusive.length
    if (!inList.length) return `La lista ${deleteListTarget.name} è vuota e verrà eliminata. Non si può annullare.`
    let text = `La lista ${deleteListTarget.name} verrà eliminata. `
    text += exclusive.length === 0
      ? 'Nessun articolo verrà eliminato'
      : exclusive.length === 1
        ? '1 articolo che si trova solo in questa lista verrà eliminato'
        : `${exclusive.length} articoli che si trovano solo in questa lista verranno eliminati`
    if (shared > 0) {
      text += shared === 1
        ? '; 1 articolo che è anche in altre liste resterà nelle altre liste'
        : `; ${shared} articoli che sono anche in altre liste resteranno nelle altre liste`
    }
    return `${text}. Non si può annullare.`
  }, [deleteListTarget, store.items])

  const confirmDeleteList = async (list: ListRecord) => {
    if (store.lists.length <= 1) {
      toast('Non puoi eliminare l\'unica lista. Puoi rinominarla.')
      return
    }
    setDeleteListTarget(list)
    const { returnValue } = await askDeleteList.open()
    if (returnValue === 'confirm') await store.removeList(list.id)
    setDeleteListTarget(null)
  }

  const confirmDeleteItem = async (item: ItemRecord) => {
    setDeleteItemTarget(item)
    if (listIdsOf(item).length > 1 && item.inLists[store.current] != null) {
      const { returnValue } = await askRemove.open()
      if (returnValue === 'one') await store.removeFromCurrent(item)
      if (returnValue === 'all') await store.deleteItem(item)
    } else {
      const { returnValue } = await askDeleteItem.open()
      if (returnValue === 'confirm') await store.deleteItem(item)
    }
    setDeleteItemTarget(null)
  }

  if (store.error) {
    return (
      <div className="mx-auto max-w-[560px] px-5 py-16 text-center">
        <h1 className="text-2xl font-semibold">Memoria non disponibile</h1>
        <p className="mt-2 text-[var(--muted-foreground)]">{store.error}</p>
      </div>
    )
  }

  if (!store.ready) {
    return <div className="grid min-h-dvh place-items-center text-[var(--muted-foreground)]">Caricamento…</div>
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-[560px] flex-col">
      <main className="safe-top min-h-0 flex-1 overflow-auto px-4 pb-52">
        {store.tab === 'list' ? (
          <ListScreen
            onAddItem={() => setItemDialog({ open: true, item: null })}
            onEditItem={(item) => setItemDialog({ open: true, item })}
            onDeleteItem={(item) => void confirmDeleteItem(item)}
            onItemLists={setListsItem}
            onAddList={() => setListDialog({ open: true, list: null })}
            onRenameList={() => store.currentList && setListDialog({ open: true, list: store.currentList })}
            onDeleteList={() => store.currentList && void confirmDeleteList(store.currentList)}
          />
        ) : null}
        {store.tab === 'overview' ? <OverviewScreen /> : null}
        {store.tab === 'settings' ? (
          <SettingsScreen
            onAddList={() => setListDialog({ open: true, list: null })}
            onRenameList={(id) => setListDialog({ open: true, list: store.lists.find((list) => list.id === id) || null })}
            onDeleteList={(id) => {
              const list = store.lists.find((entry) => entry.id === id)
              if (list) void confirmDeleteList(list)
            }}
            onImportAsk={async (file) => {
              setPendingImport(file)
              const { returnValue } = await askImport.open()
              if (returnValue === 'confirm') {
                try {
                  await store.importBackup(file)
                } catch (error) {
                  console.error(error)
                  toast.error('Ripristino non riuscito.')
                }
              }
              setPendingImport(null)
            }}
          />
        ) : null}
      </main>

      {store.reorder && store.tab === 'list' ? null : (
        <nav className="safe-bottom pointer-events-none fixed inset-x-0 bottom-0 z-20 px-4">
          <div className="pointer-events-auto mx-auto flex max-w-[420px] flex-col items-stretch gap-3">
            <div className="flex justify-end">
              <GlassButton
                size="lg"
                aria-label="Aggiungi articolo"
                material="tinted"
                className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                icon={<Icon icon={Add01Icon} />}
                iconPosition="start"
                onClick={() => setItemDialog({ open: true, item: null })}
              >
                Aggiungi
              </GlassButton>
            </div>
            <GlassTabs
              aria-label="Sezioni"
              size="lg"
              className="w-full"
              value={store.tab}
              onValueChange={(value) => store.setTab(value)}
              options={[
                { value: 'list', label: 'Lista' },
                { value: 'overview', label: 'Panoramica' },
                { value: 'settings', label: 'Impostazioni' },
              ]}
            />
          </div>
        </nav>
      )}

      <ListNameDialog open={listDialog.open} list={listDialog.list} onOpenChange={(open) => setListDialog((prev) => ({ ...prev, open }))} />
      <ItemDialog open={itemDialog.open} item={itemDialog.item} onOpenChange={(open) => setItemDialog((prev) => ({ ...prev, open }))} />
      <ItemListsDialog item={listsItem} onOpenChange={(open) => { if (!open) setListsItem(null) }} />

      <GlassDialog alert controller={askDeleteList}>
        <GlassDialogContent>
          <GlassDialogTitle>Eliminare la lista?</GlassDialogTitle>
          <GlassDialogDescription>{deleteListMessage}</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Annulla</GlassDialogClose>
            <GlassDialogClose variant="solid" value="confirm">
              Elimina lista
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>

      <GlassDialog alert controller={askDeleteItem}>
        <GlassDialogContent>
          <GlassDialogTitle>Eliminare l’articolo?</GlassDialogTitle>
          <GlassDialogDescription>
            {(deleteItemTarget?.name || domainOf(deleteItemTarget?.url || '') || 'Articolo')} verrà tolto dalla lista.
          </GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Annulla</GlassDialogClose>
            <GlassDialogClose variant="solid" value="confirm">
              Elimina
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>

      <GlassDialog alert controller={askRemove}>
        <GlassDialogContent>
          <GlassDialogTitle>Togliere l’articolo?</GlassDialogTitle>
          <GlassDialogDescription>
            {(deleteItemTarget?.name || domainOf(deleteItemTarget?.url || '') || 'Articolo')} è in {deleteItemTarget ? listIdsOf(deleteItemTarget).length : 0} liste.
          </GlassDialogDescription>
          <GlassDialogFooter stack>
            <GlassDialogClose>Annulla</GlassDialogClose>
            <GlassDialogClose value="one">Togli da questa lista</GlassDialogClose>
            <GlassDialogClose variant="solid" value="all">
              Elimina da tutte le liste
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>

      <GlassDialog alert controller={askImport}>
        <GlassDialogContent>
          <GlassDialogTitle>Ripristinare il backup?</GlassDialogTitle>
          <GlassDialogDescription>
            Verranno sostituiti tutti i dati attuali con quelli del backup{pendingImport ? ` (${pendingImport.name})` : ''}.
          </GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Annulla</GlassDialogClose>
            <GlassDialogClose variant="solid" value="confirm">
              Ripristina
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>

      <GlassToaster
        side="bottom"
        align="center"
        offset={96}
        title="Carrello Unico"
        labels={{ less: 'Mostra meno', clear: 'Cancella' }}
        aria-label="Avvisi"
      />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { toast } from '@/components/liquid-glass/glass-toast'
import { buildBackup, downloadBackup, parseBackup } from '@/lib/backup'
import {
  assignLists,
  connectDb,
  deleteListRecords,
  deleteRecord,
  loadLibrary,
  putRecord,
  replaceLibrary,
  saveOrder,
  setMeta,
} from '@/lib/db'
import { itemsInList, listIdsOf, uid } from '@/lib/format'
import { applyTheme, readTheme, saveTheme } from '@/lib/theme'
import type { ItemRecord, ListRecord, TabId, ThemeName } from '@/lib/types'

type Store = {
  ready: boolean
  error: string | null
  lists: ListRecord[]
  items: ItemRecord[]
  current: string
  group: boolean
  tab: TabId
  reorder: boolean
  installHidden: boolean
  persisted: boolean | null
  theme: ThemeName
  deferredInstall: BeforeInstallPromptEvent | null
  currentList: ListRecord | undefined
  listItems: ItemRecord[]
  setTab: (tab: TabId) => void
  setReorder: (value: boolean) => void
  pickList: (id: string) => Promise<void>
  toggleGroup: (value: boolean) => Promise<void>
  hideInstall: () => Promise<void>
  promptInstall: () => Promise<void>
  setTheme: (theme: ThemeName) => void
  createList: (name: string) => Promise<void>
  renameList: (id: string, name: string) => Promise<void>
  removeList: (id: string) => Promise<void>
  saveItem: (item: ItemRecord, listIds: string[], isNew: boolean) => Promise<void>
  removeFromCurrent: (item: ItemRecord) => Promise<void>
  deleteItem: (item: ItemRecord) => Promise<void>
  setItemLists: (item: ItemRecord, listIds: string[]) => Promise<void>
  reorderItems: (ids: string[]) => Promise<void>
  moveItem: (id: string, delta: number) => Promise<void>
  exportBackup: (share: boolean) => Promise<void>
  importBackup: (file: File) => Promise<boolean>
}

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const StoreContext = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lists, setLists] = useState<ListRecord[]>([])
  const [items, setItems] = useState<ItemRecord[]>([])
  const [current, setCurrent] = useState('')
  const [group, setGroup] = useState(false)
  const [tab, setTab] = useState<TabId>('list')
  const [reorder, setReorder] = useState(false)
  const [installHidden, setInstallHidden] = useState(false)
  const [persisted, setPersisted] = useState<boolean | null>(null)
  const [theme, setThemeState] = useState<ThemeName>(() => readTheme())
  const [deferredInstall, setDeferredInstall] = useState<BeforeInstallPromptEvent | null>(null)

  const refresh = useCallback(async () => {
    const data = await loadLibrary()
    setLists(data.lists)
    setItems(data.items)
    setCurrent(data.current)
    setGroup(data.group)
    setInstallHidden(data.installHidden)
  }, [])

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        await connectDb()
        if (cancelled) return
        await refresh()
        if (!cancelled) setReady(true)
        try {
          if (navigator.storage?.persist) {
            const ok = (await navigator.storage.persisted()) || (await navigator.storage.persist())
            if (!cancelled) setPersisted(ok)
          }
        } catch {
          /* ignore */
        }
      } catch (err) {
        console.error(err)
        if (!cancelled) setError('Il browser non permette di salvare i dati (forse stai usando la navigazione privata). Apri l\'app in una finestra normale.')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [refresh])

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault()
      setDeferredInstall(event as BeforeInstallPromptEvent)
    }
    const onInstalled = () => setDeferredInstall(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const currentList = lists.find((list) => list.id === current) || lists[0]
  const listItems = useMemo(() => (currentList ? itemsInList(items, currentList.id) : []), [items, currentList])

  const pickList = async (id: string) => {
    setReorder(false)
    setCurrent(id)
    await setMeta('current', id)
  }

  const toggleGroup = async (value: boolean) => {
    setGroup(value)
    await setMeta('group', value)
  }

  const hideInstall = async () => {
    setInstallHidden(true)
    await setMeta('installHidden', true)
  }

  const promptInstall = async () => {
    if (!deferredInstall) return
    await deferredInstall.prompt()
    await deferredInstall.userChoice
    setDeferredInstall(null)
  }

  const setTheme = (next: ThemeName) => {
    setThemeState(next)
    saveTheme(next)
  }

  const createList = async (name: string) => {
    const list: ListRecord = { id: uid(), name, createdAt: Date.now() }
    await putRecord('lists', list)
    setLists((prev) => [...prev, list])
    setCurrent(list.id)
    await setMeta('current', list.id)
    setTab('list')
    toast.success('Lista creata')
  }

  const renameList = async (id: string, name: string) => {
    const list = lists.find((entry) => entry.id === id)
    if (!list) return
    const next = { ...list, name }
    await putRecord('lists', next)
    setLists((prev) => prev.map((entry) => (entry.id === id ? next : entry)))
    toast.success('Lista rinominata')
  }

  const removeList = async (id: string) => {
    if (lists.length <= 1) {
      toast('Non puoi eliminare l\'unica lista. Puoi rinominarla.')
      return
    }
    const inList = itemsInList(items, id)
    const exclusive = inList.filter((item) => listIdsOf(item).length === 1)
    const shared = inList.filter((item) => listIdsOf(item).length > 1).map((item) => {
      const next = { ...item, inLists: { ...item.inLists } }
      delete next.inLists[id]
      return next
    })
    await deleteListRecords(
      id,
      exclusive.map((item) => item.id),
      shared,
    )
    const nextLists = lists.filter((list) => list.id !== id)
    const nextItems = items
      .filter((item) => !exclusive.some((gone) => gone.id === item.id))
      .map((item) => shared.find((entry) => entry.id === item.id) || item)
    setLists(nextLists)
    setItems(nextItems)
    if (current === id) {
      setCurrent(nextLists[0].id)
      await setMeta('current', nextLists[0].id)
    }
    toast.success('Lista eliminata')
  }

  const saveItem = async (item: ItemRecord, selected: string[], isNew: boolean) => {
    await putRecord('items', item)
    const nextItems = isNew ? [...items, item] : items.map((entry) => (entry.id === item.id ? item : entry))
    await assignLists(item, selected, nextItems)
    setItems(nextItems.map((entry) => (entry.id === item.id ? item : entry)))
    setTab('list')
    if (!selected.includes(current) && selected[0]) {
      setCurrent(selected[0])
      await setMeta('current', selected[0])
    }
    toast.success(isNew ? 'Articolo aggiunto' : 'Articolo aggiornato')
    try {
      if (navigator.storage?.persist) setPersisted((await navigator.storage.persisted()) || (await navigator.storage.persist()))
    } catch {
      /* ignore */
    }
  }

  const removeFromCurrent = async (item: ItemRecord) => {
    const next = { ...item, inLists: { ...item.inLists } }
    delete next.inLists[current]
    await putRecord('items', next)
    setItems((prev) => prev.map((entry) => (entry.id === item.id ? next : entry)))
    toast.success('Tolto da questa lista')
  }

  const deleteItem = async (item: ItemRecord) => {
    await deleteRecord('items', item.id)
    setItems((prev) => prev.filter((entry) => entry.id !== item.id))
    toast.success(listIdsOf(item).length > 1 ? 'Articolo eliminato da tutte le liste' : 'Articolo eliminato')
  }

  const setItemLists = async (item: ItemRecord, selected: string[]) => {
    const before = new Set(listIdsOf(item))
    await assignLists(item, selected, items)
    setItems((prev) => prev.map((entry) => (entry.id === item.id ? item : entry)))
    const added = selected.filter((id) => !before.has(id)).length
    const removed = [...before].filter((id) => !selected.includes(id)).length
    toast.success(added && !removed ? 'Aggiunto ad altre liste' : added || removed ? 'Liste aggiornate' : 'Nessuna modifica')
  }

  const reorderItems = async (ids: string[]) => {
    const next = items.map((item) => ({ ...item, inLists: { ...item.inLists } }))
    await saveOrder(current, ids, next)
    setItems(next)
  }

  const moveItem = async (id: string, delta: number) => {
    const ids = listItems.map((item) => item.id)
    const index = ids.indexOf(id)
    const target = index + delta
    if (index < 0 || target < 0 || target >= ids.length) return
    ids.splice(index, 1)
    ids.splice(target, 0, id)
    await reorderItems(ids)
  }

  const exportBackup = async (share: boolean) => {
    toast('Preparo il backup…')
    const backup = await buildBackup(lists, items, current)
    const result = await downloadBackup(backup, share)
    if (result === 'shared') toast.success('Backup condiviso')
    else if (result === 'saved') toast.success('Backup salvato')
  }

  const importBackup = async (file: File) => {
    let parsed
    try {
      parsed = parseBackup(JSON.parse(await file.text()))
    } catch {
      toast.error('Il file non è valido.')
      return false
    }
    if (!parsed) {
      toast.error('Questo non è un backup di Carrello Unico.')
      return false
    }
    await replaceLibrary(parsed.lists, parsed.items, parsed.current)
    await refresh()
    setTab('list')
    toast.success('Backup ripristinato')
    return true
  }

  const value: Store = {
    ready,
    error,
    lists,
    items,
    current,
    group,
    tab,
    reorder,
    installHidden,
    persisted,
    theme,
    deferredInstall,
    currentList,
    listItems,
    setTab: (next) => {
      setTab(next)
      setReorder(false)
    },
    setReorder,
    pickList,
    toggleGroup,
    hideInstall,
    promptInstall,
    setTheme,
    createList,
    renameList,
    removeList,
    saveItem,
    removeFromCurrent,
    deleteItem,
    setItemLists,
    reorderItems,
    moveItem,
    exportBackup,
    importBackup,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const store = useContext(StoreContext)
  if (!store) throw new Error('Store missing')
  return store
}

export function usePhotoUrl(photo: Blob | null) {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!photo) {
      setUrl(null)
      return
    }
    const next = URL.createObjectURL(photo)
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [photo])
  return url
}

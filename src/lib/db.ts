import { isFiniteNumber, itemInList, itemsInList, listIdsOf, orderInList, uid } from '@/lib/format'
import type { ItemRecord, ListRecord, MetaRecord } from '@/lib/types'

const DB_NAME = 'carrello-unico'
const DB_VERSION = 1

let db: IDBDatabase | null = null

function openDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB non disponibile'))
      return
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const next = req.result
      next.createObjectStore('lists', { keyPath: 'id' })
      next.createObjectStore('items', { keyPath: 'id' }).createIndex('listId', 'listId')
      next.createObjectStore('meta', { keyPath: 'key' })
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

function tx<T>(stores: string[], mode: IDBTransactionMode, run: (transaction: IDBTransaction) => IDBRequest<T> | void) {
  return new Promise<T>((resolve, reject) => {
    if (!db) {
      reject(new Error('Database non aperto'))
      return
    }
    const transaction = db.transaction(stores, mode)
    let result: T
    transaction.oncomplete = () => resolve(result)
    transaction.onerror = () => reject(transaction.error)
    transaction.onabort = () => reject(transaction.error || new Error('Operazione annullata'))
    const request = run(transaction)
    if (request) {
      request.onsuccess = () => {
        result = request.result
      }
      request.onerror = () => reject(request.error)
    }
  })
}

export async function connectDb() {
  db = await openDb()
  return db
}

export function getAll<T>(store: string) {
  return tx<T[]>([store], 'readonly', (transaction) => transaction.objectStore(store).getAll() as IDBRequest<T[]>)
}

export function putRecord(store: string, value: unknown) {
  return tx([store], 'readwrite', (transaction) => {
    transaction.objectStore(store).put(value)
  })
}

export function deleteRecord(store: string, id: string) {
  return tx([store], 'readwrite', (transaction) => {
    transaction.objectStore(store).delete(id)
  })
}

export function setMeta(key: string, value: unknown) {
  return putRecord('meta', { key, value } satisfies MetaRecord)
}

export async function readMeta() {
  const rows = await getAll<MetaRecord>('meta')
  const meta: Record<string, unknown> = {}
  rows.forEach((row) => {
    meta[row.key] = row.value
  })
  return meta
}

export function migrateItems(items: ItemRecord[], lists: ListRecord[]) {
  const known = new Set(lists.map((list) => list.id))
  const fallback = lists[0]?.id
  const changed: ItemRecord[] = []
  for (const item of items) {
    let dirty = false
    if (!item.inLists || typeof item.inLists !== 'object' || Array.isArray(item.inLists)) {
      const next: Record<string, number | null> = {}
      if (Array.isArray(item.listIds) && item.listIds.length) {
        item.listIds.forEach((id) => {
          next[String(id)] = isFiniteNumber(item.order) ? item.order : null
        })
      } else if (item.listId != null && item.listId !== '') {
        next[String(item.listId)] = isFiniteNumber(item.order) ? item.order : null
      }
      item.inLists = next
      dirty = true
    }
    for (const id of Object.keys(item.inLists)) {
      if (!known.has(id)) {
        delete item.inLists[id]
        dirty = true
      }
    }
    if (!Object.keys(item.inLists).length && fallback) {
      item.inLists[fallback] = null
      dirty = true
    }
    if ('listId' in item || 'order' in item) {
      delete item.listId
      delete item.order
      dirty = true
    }
    if (dirty) changed.push(item)
  }
  return changed
}

export function normalizeOrders(lists: ListRecord[], items: ItemRecord[]) {
  const changed = new Set<ItemRecord>()
  for (const list of lists) {
    const ordered = items
      .filter((item) => itemInList(item, list.id))
      .map((item, index) => [item, index] as const)
    ordered.sort((a, b) => {
      const ao = orderInList(a[0], list.id)
      const bo = orderInList(b[0], list.id)
      const an = isFiniteNumber(ao)
      const bn = isFiniteNumber(bo)
      if (an && bn && ao !== bo) return (ao as number) - (bo as number)
      if (an !== bn) return an ? -1 : 1
      return a[0].createdAt - b[0].createdAt || a[1] - b[1]
    })
    ordered.forEach(([item], index) => {
      if (item.inLists[list.id] !== index) {
        item.inLists[list.id] = index
        changed.add(item)
      }
    })
  }
  return [...changed]
}

export async function persistItems(items: ItemRecord[]) {
  if (!items.length) return
  await tx(['items'], 'readwrite', (transaction) => {
    items.forEach((item) => transaction.objectStore('items').put(item))
  })
}

export async function loadLibrary() {
  const lists = (await getAll<ListRecord>('lists')).sort((a, b) => a.createdAt - b.createdAt)
  const items = await getAll<ItemRecord>('items')
  const migrated = new Set(migrateItems(items, lists.length ? lists : []))
  if (!lists.length) {
    const created: ListRecord = { id: uid(), name: 'La mia lista', createdAt: Date.now() }
    await putRecord('lists', created)
    lists.push(created)
    migrateItems(items, lists).forEach((item) => migrated.add(item))
  }
  normalizeOrders(lists, items).forEach((item) => migrated.add(item))
  await persistItems([...migrated])
  const meta = await readMeta()
  const current = lists.some((list) => list.id === meta.current) ? String(meta.current) : lists[0].id
  return {
    lists,
    items,
    current,
    group: !!meta.group,
    installHidden: !!meta.installHidden,
  }
}

export async function saveOrder(listId: string, ids: string[], items: ItemRecord[]) {
  const current = itemsInList(items, listId)
  const next = ids.map((id) => current.find((item) => item.id === id)).filter(Boolean) as ItemRecord[]
  if (next.length !== current.length) return items
  const changed: ItemRecord[] = []
  next.forEach((item, index) => {
    if (item.inLists[listId] !== index) {
      item.inLists[listId] = index
      changed.push(item)
    }
  })
  await persistItems(changed)
  return items
}

export function nextOrder(listId: string, items: ItemRecord[]) {
  return itemsInList(items, listId).reduce((min, item) => Math.min(min, isFiniteNumber(orderInList(item, listId)) ? (orderInList(item, listId) as number) : 0), 0) - 1
}

export async function assignLists(item: ItemRecord, listIds: string[], items: ItemRecord[]) {
  const wanted = new Set(listIds)
  const current = listIdsOf(item)
  for (const id of current) {
    if (!wanted.has(id)) delete item.inLists[id]
  }
  for (const id of listIds) {
    if (!current.includes(id)) item.inLists[id] = nextOrder(id, items)
  }
  await putRecord('items', item)
}

export async function replaceLibrary(lists: ListRecord[], items: ItemRecord[], current: string) {
  await tx(['lists', 'items', 'meta'], 'readwrite', (transaction) => {
    transaction.objectStore('lists').clear()
    transaction.objectStore('items').clear()
    lists.forEach((list) => transaction.objectStore('lists').put(list))
    items.forEach((item) => transaction.objectStore('items').put(item))
    transaction.objectStore('meta').put({ key: 'current', value: current })
  })
}

export async function deleteListRecords(listId: string, exclusiveIds: string[], shared: ItemRecord[]) {
  await tx(['lists', 'items'], 'readwrite', (transaction) => {
    transaction.objectStore('lists').delete(listId)
    exclusiveIds.forEach((id) => transaction.objectStore('items').delete(id))
    shared.forEach((item) => transaction.objectStore('items').put(item))
  })
}

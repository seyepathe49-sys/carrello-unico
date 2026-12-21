import { blobToDataUrl, dataUrlToBlob } from '@/lib/photo'
import { isFiniteNumber, listIdsOf } from '@/lib/format'
import type { ItemRecord, ListRecord } from '@/lib/types'

export type BackupFile = {
  app: string
  version: number
  exportedAt: string
  current: string
  lists: ListRecord[]
  items: Array<{
    id: string
    inLists?: Record<string, number | null>
    listId?: string
    listIds?: string[]
    order?: number | null
    createdAt: number
    url: string
    priceCents: number
    qty: number
    name: string
    note: string
    photo: string | null
  }>
}

function inListsFromBackup(item: BackupFile['items'][number]) {
  const next: Record<string, number | null> = {}
  if (item.inLists && typeof item.inLists === 'object' && !Array.isArray(item.inLists)) {
    for (const id of Object.keys(item.inLists)) next[id] = isFiniteNumber(item.inLists[id]) ? item.inLists[id] : null
  } else if (Array.isArray(item.listIds) && item.listIds.length) {
    item.listIds.forEach((id) => {
      next[String(id)] = isFiniteNumber(item.order) ? item.order : null
    })
  } else if (item.listId != null && item.listId !== '') {
    next[String(item.listId)] = isFiniteNumber(item.order) ? item.order : null
  }
  return next
}

export async function buildBackup(lists: ListRecord[], items: ItemRecord[], current: string): Promise<BackupFile> {
  const packed = []
  for (const item of items) {
    packed.push({
      id: item.id,
      inLists: { ...item.inLists },
      listId: listIdsOf(item)[0],
      createdAt: item.createdAt,
      url: item.url,
      priceCents: item.priceCents,
      qty: item.qty,
      name: item.name,
      note: item.note,
      photo: item.photo ? await blobToDataUrl(item.photo) : null,
    })
  }
  return {
    app: 'carrello-unico',
    version: 2,
    exportedAt: new Date().toISOString(),
    current,
    lists,
    items: packed,
  }
}

export function parseBackup(raw: unknown) {
  const data = raw as BackupFile
  if (!data || data.app !== 'carrello-unico' || !Array.isArray(data.lists) || !Array.isArray(data.items) || !data.lists.length) {
    return null
  }
  const lists: ListRecord[] = data.lists.map((list) => ({
    id: String(list.id),
    name: String(list.name || 'Lista'),
    createdAt: Number(list.createdAt) || Date.now(),
  }))
  const items: ItemRecord[] = data.items.map((item) => ({
    id: String(item.id),
    createdAt: Number(item.createdAt) || Date.now(),
    url: String(item.url || ''),
    priceCents: Number(item.priceCents) || 0,
    qty: Number(item.qty) || 1,
    name: String(item.name || ''),
    note: String(item.note || ''),
    photo: item.photo ? dataUrlToBlob(item.photo) : null,
    inLists: inListsFromBackup(item),
    listId: String(item.listId || ''),
  }))
  const current = lists.some((list) => list.id === data.current) ? data.current : lists[0].id
  return { lists, items, current }
}

export async function downloadBackup(backup: BackupFile, share: boolean) {
  const file = new File([JSON.stringify(backup)], `carrello-unico-backup-${new Date().toISOString().slice(0, 10)}.json`, {
    type: 'application/json',
  })
  if (share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Backup Carrello Unico' })
      return 'shared' as const
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return 'aborted' as const
    }
  }
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
  return 'saved' as const
}

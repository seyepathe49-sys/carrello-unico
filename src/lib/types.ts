export type ListRecord = {
  id: string
  name: string
  createdAt: number
}

export type ItemRecord = {
  id: string
  createdAt: number
  url: string
  priceCents: number
  qty: number
  name: string
  note: string
  photo: Blob | null
  inLists: Record<string, number | null>
  listId?: string
  listIds?: string[]
  order?: number | null
}

export type MetaRecord = {
  key: string
  value: unknown
}

export type TabId = 'list' | 'overview' | 'settings'

export type ThemeName = 'light' | 'dark'

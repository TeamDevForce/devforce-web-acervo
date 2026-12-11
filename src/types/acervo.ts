export type Book = {
  id: string
  title: string
  author: string
  publisher: string
  code: string
  available: boolean
  location: string
}

export type CategoryTone = 'red' | 'blue' | 'green'

export type Category = {
  id: string
  name: string
  description: string
  total: number
  tone: CategoryTone
  books: Book[]
}

export type AcervoStats = {
  works: number
  categories: number
  availablePercent: number
}

export type SearchField = 'title' | 'author' | 'publisher' | 'all'

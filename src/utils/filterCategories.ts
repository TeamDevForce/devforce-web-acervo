import type { Category, SearchField } from '../types/acervo'

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export function filterCategories(categories: Category[], query: string, field: SearchField): Category[] {
  const term = normalize(query.trim())
  if (!term) return categories

  return categories
    .map((category) => ({
      ...category,
      books: category.books.filter((book) => {
        const haystack =
          field === 'all' ? `${book.title} ${book.author} ${book.publisher}` : book[field]
        return normalize(haystack).includes(term)
      }),
    }))
    .filter((category) => category.books.length > 0)
}

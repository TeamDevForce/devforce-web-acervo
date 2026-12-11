import type { AcervoStats, Book, Category, CategoryTone } from '../types/acervo'

type BookSeed = [title: string, author: string, publisher: string, location: string]

const makeBooks = (prefix: string, seeds: BookSeed[]): Book[] =>
  seeds.map(([title, author, publisher, location], index) => ({
    id: `${prefix}-${index + 1}`,
    title,
    author,
    publisher,
    location,
    code: 'PIB-0412',
    available: true,
  }))

const makeCategory = (
  id: string,
  name: string,
  description: string,
  total: number,
  tone: CategoryTone,
  seeds: BookSeed[],
): Category => ({ id, name, description, total, tone, books: makeBooks(id, seeds) })

const categories: Category[] = [
  makeCategory(
    'historia-do-cristianismo',
    'História do Cristianismo',
    'Da igreja primitiva à Reforma e ao protestantismo brasileiro.',
    28,
    'red',
    [
      ['História da Igreja Cristã', 'Earle E. Cairns', 'Editora Vida Nova', 'Estante A · Prateleira 1'],
      ['Os Pais Apostólicos', 'Roberto Vieira (org.)', 'Paulus Editora', 'Estante A · Prateleira 2'],
      ['A Reforma Protestante do Século XVI', 'Roland H. Bainton', 'Editora Sinodal', 'Estante A · Prateleira 3'],
      ['História do Cristianismo no Brasil', 'Ricardo Bitun', 'Fonte Editorial', 'Estante A · Prateleira 4'],
    ],
  ),
  makeCategory(
    'teologia-biblica',
    'Teologia Bíblica',
    'Exegese, comentários e teologia do Antigo e do Novo Testamento.',
    41,
    'blue',
    [
      ['Institutas da Religião Cristã', 'João Calvino', 'Editora Cultura Cristã', 'Estante B · Prateleira 4'],
      ['Teologia do Novo Testamento', 'George Eldon Ladd', 'Editora Hagnos', 'Estante B · Prateleira 1'],
      ['Enciclopédia de Dificuldades Bíblicas', 'Gleason L. Archer', 'Editora Vida', 'Estante B · Prateleira 3'],
      ['Introdução ao Pentateuco', 'Jorge Pinheiro', 'Mundo Cristão', 'Estante B · Prateleira 2'],
    ],
  ),
  makeCategory(
    'teologia-moral',
    'Teologia Moral',
    'Ética cristã, discipulado e aplicação pastoral no cotidiano.',
    19,
    'green',
    [
      ['Princípios de Conduta Cristã', 'John Murray', 'Editora Cultura Cristã', 'Estante C · Prateleira 2'],
      ['Ética', 'Dietrich Bonhoeffer', 'Editora Sinodal', 'Estante C · Prateleira 3'],
      ['Ética Cristã: Opções e Questões', 'Norman L. Geisler', 'Editora Vida Nova', 'Estante C · Prateleira 1'],
      ['O Custo do Discipulado', 'Dietrich Bonhoeffer', 'Mundo Cristão', 'Estante C · Prateleira 4'],
    ],
  ),
]

const stats: AcervoStats = { works: 1284, categories: 12, availablePercent: 96 }

export const frequentSearches = ['Calvino', 'Comentário bíblico', 'Hermenêutica', 'Bonhoeffer']

// Mock local; substituir por chamadas HTTP quando a API estiver disponível.
export function getCategories(): Category[] {
  return categories
}

export function getStats(): AcervoStats {
  return stats
}

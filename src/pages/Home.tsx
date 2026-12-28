import { useMemo, useState } from 'react'
import CategorySection from '../components/CategorySection'
import Header from '../components/Header'
import Hero from '../components/Hero'
import SearchBar from '../components/SearchBar'
import { useTheme } from '../hooks/useTheme'
import { frequentSearches, getCategories, getStats } from '../services/acervoService'
import type { SearchField } from '../types/acervo'
import { filterCategories } from '../utils/filterCategories'
import './Home.css'

type ActiveSearch = { query: string; field: SearchField }

function Home() {
  const { theme, toggleTheme } = useTheme()
  const [search, setSearch] = useState<ActiveSearch>({ query: '', field: 'title' })

  const stats = getStats()
  const visibleCategories = useMemo(
    () => filterCategories(getCategories(), search.query, search.field),
    [search],
  )
  const isFiltering = search.query.trim() !== ''

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero stats={stats} />
        <div className="home__content">
          <SearchBar
            suggestions={frequentSearches}
            onSearch={(query, field) => setSearch({ query, field })}
          />

          {visibleCategories.map((category) => (
            <CategorySection key={category.id} category={category} showMore={!isFiltering} />
          ))}

          {visibleCategories.length === 0 && (
            <p className="home__empty">Nenhuma obra encontrada para "{search.query}".</p>
          )}
        </div>
      </main>
    </>
  )
}

export default Home

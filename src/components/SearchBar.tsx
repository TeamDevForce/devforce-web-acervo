import { useState } from 'react'
import type { FormEvent } from 'react'
import Icon from './Icon'
import type { SearchField } from '../types/acervo'
import './SearchBar.css'

type SearchBarProps = {
  suggestions: string[]
  onSearch: (query: string, field: SearchField) => void
}

const fieldOptions: { value: SearchField; label: string }[] = [
  { value: 'title', label: 'Título' },
  { value: 'author', label: 'Autor' },
  { value: 'publisher', label: 'Editora' },
  { value: 'all', label: 'Todos' },
]

function SearchBar({ suggestions, onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [field, setField] = useState<SearchField>('title')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(query, field)
  }

  const handleSuggestion = (term: string) => {
    setQuery(term)
    setField('all')
    onSearch(term, 'all')
  }

  return (
    <div className="search">
      <form className="search__form" role="search" onSubmit={handleSubmit}>
        <div className="search__select">
          <select
            aria-label="Pesquisar por"
            value={field}
            onChange={(event) => setField(event.target.value as SearchField)}
          >
            {fieldOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Icon name="chevron-down" size={11} />
        </div>
        <div className="search__input">
          <Icon name="search" size={14} />
          <input
            type="search"
            placeholder="Buscar por título no acervo..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <button type="submit" className="button button--primary">
          <Icon name="search" size={13} /> Buscar
        </button>
      </form>

      <div className="search__suggestions">
        <span>Buscas frequentes:</span>
        {suggestions.map((term) => (
          <button key={term} type="button" onClick={() => handleSuggestion(term)}>
            {term}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchBar

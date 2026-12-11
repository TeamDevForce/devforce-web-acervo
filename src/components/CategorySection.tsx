import { useRef } from 'react'
import BookCard from './BookCard'
import Icon from './Icon'
import MoreCard from './MoreCard'
import type { Category } from '../types/acervo'
import './CategorySection.css'

type CategorySectionProps = {
  category: Category
  showMore: boolean
}

function CategorySection({ category, showMore }: CategorySectionProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const remaining = category.total - category.books.length

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section className="category" aria-labelledby={`category-${category.id}`}>
      <div className="category__header">
        <div>
          <div className="category__heading">
            <h2 id={`category-${category.id}`}>{category.name}</h2>
            <span className={`category__badge category__badge--${category.tone}`}>
              {category.total} obras
            </span>
          </div>
          <p className="category__description">{category.description}</p>
        </div>

        <div className="category__actions">
          <a className="category__all" href="#/categorias">
            Ver todos <Icon name="arrow-right" size={11} />
          </a>
          <button
            type="button"
            className="category__nav"
            onClick={() => scroll(-1)}
            aria-label={`Anterior em ${category.name}`}
          >
            <Icon name="chevron-left" size={12} />
          </button>
          <button
            type="button"
            className="category__nav"
            onClick={() => scroll(1)}
            aria-label={`Próximo em ${category.name}`}
          >
            <Icon name="chevron-right" size={12} />
          </button>
        </div>
      </div>

      <div className="category__track" ref={trackRef}>
        {category.books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
        {showMore && remaining > 0 && <MoreCard remaining={remaining} categoryName={category.name} />}
      </div>
    </section>
  )
}

export default CategorySection

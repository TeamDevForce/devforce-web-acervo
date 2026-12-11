import BookCover from './BookCover'
import Icon from './Icon'
import type { Book } from '../types/acervo'
import './BookCard.css'

type BookCardProps = {
  book: Book
}

function BookCard({ book }: BookCardProps) {
  return (
    <article className="book-card">
      <BookCover title={book.title} author={book.author} />

      <div className="book-card__tags">
        <span className="book-card__code">
          <Icon name="bookmark" size={9} /> {book.code}
        </span>
        <span className={`book-card__status${book.available ? '' : ' book-card__status--off'}`}>
          {book.available ? 'Disponível' : 'Emprestado'}
        </span>
      </div>

      <h3 className="book-card__title">{book.title}</h3>
      <p className="book-card__author">{book.author}</p>
      <p className="book-card__publisher">{book.publisher}</p>
      <p className="book-card__location">
        <Icon name="pin" size={9} /> {book.location}
      </p>

      <a className="book-card__more" href={`#/livros/${book.id}`}>
        Mais informações <Icon name="arrow-right" size={11} />
      </a>
    </article>
  )
}

export default BookCard

import './BookCover.css'

type BookCoverProps = {
  title: string
  author: string
}

function BookCover({ title, author }: BookCoverProps) {
  return (
    <div className="cover" role="img" aria-label={`Capa de ${title}`}>
      <span className="cover__spine" />
      <div className="cover__content">
        <span className="cover__brand">Acervo PIB</span>
        <h4 className="cover__title">{title}</h4>
        <span className="cover__author">{author}</span>
      </div>
    </div>
  )
}

export default BookCover

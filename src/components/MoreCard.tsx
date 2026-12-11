import Icon from './Icon'
import './MoreCard.css'

type MoreCardProps = {
  remaining: number
  categoryName: string
}

function MoreCard({ remaining, categoryName }: MoreCardProps) {
  return (
    <a className="more-card" href="#/categorias">
      <span className="more-card__icon">
        <Icon name="book-open" size={16} />
      </span>
      <strong>+ {remaining} livros</strong>
      <small>Ver toda a categoria {categoryName}</small>
    </a>
  )
}

export default MoreCard

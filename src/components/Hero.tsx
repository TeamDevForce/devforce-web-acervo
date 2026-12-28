import Icon from './Icon'
import type { AcervoStats } from '../types/acervo'
import './Hero.css'

type HeroProps = {
  stats: AcervoStats
}

function Hero({ stats }: HeroProps) {
  const format = new Intl.NumberFormat('pt-BR')

  return (
    <section className="hero">
      <span className="hero__icon">
        <Icon name="book-open" size={24} />
      </span>
      <p className="hero__eyebrow">Primeira Igreja Batista de Cruz das Almas</p>
      <h1 className="hero__title">Acervo PIB</h1>
      <p className="hero__description">
        Catálogo dos livros, documentos e manuscritos de estudo teológico da nossa biblioteca.
        Consulte a disponibilidade e onde encontrar cada obra na igreja.
      </p>
      <ul className="hero__stats">
        <li>
          <strong>{format.format(stats.works)}</strong> obras catalogadas
        </li>
        <li>
          <strong>{stats.categories}</strong> categorias
        </li>
        <li>
          <strong>{stats.availablePercent}%</strong> disponíveis para consulta
        </li>
      </ul>
    </section>
  )
}

export default Hero

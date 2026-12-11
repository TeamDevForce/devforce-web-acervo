import Icon from './Icon'
import type { Theme } from '../hooks/useTheme'
import './Header.css'

type HeaderProps = {
  theme: Theme
  onToggleTheme: () => void
}

function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__brand" href="/">
          <span className="header__logo">
            <Icon name="book-open" size={16} />
          </span>
          <span className="header__brand-text">
            <strong>Acervo PIB</strong>
            <small>Biblioteca teológica</small>
          </span>
        </a>

        <nav className="header__nav" aria-label="Principal">
          <button type="button" className="header__link">
            Categorias <Icon name="chevron-down" size={12} />
          </button>
          <button type="button" className="header__link">
            Contate-nos <Icon name="chevron-down" size={12} />
          </button>
          <button
            type="button"
            className="header__icon-button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={15} />
          </button>
          <button type="button" className="button button--outline">
            <Icon name="lock" size={13} /> Área administrativa
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header

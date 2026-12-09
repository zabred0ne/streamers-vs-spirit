import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/landingData';

interface HeaderProps {
  gleamUser: string | null;
  onOpenAuth: () => void;
}

export function Header({ gleamUser, onOpenAuth }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          href="#top"
          className="site-header__logo"
          aria-label="MyCSGO × Team Spirit — на главную"
        >
          <img
            src="./assets/logo-mycsgo.svg"
            alt="MyCSGO"
            width={122}
            height={24}
            className="site-header__logo-mycsgo"
          />
          <span className="site-header__logo-divider" aria-hidden="true" />
          <span className="site-header__logo-spirit">
            <img
              src="./assets/logo-spirit.svg"
              alt="Team Spirit"
              width={27}
              height={32}
              className="site-header__logo-spirit-img"
            />
          </span>
        </a>

        <nav className="site-header__nav" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href} className="site-header__nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__auth"
            onClick={onOpenAuth}
            aria-label={gleamUser ? `Профиль Gleam: ${gleamUser}` : 'Войти через Gleam'}
          >
            <img
              src="./assets/icon-gleam.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
              className="site-header__auth-icon"
            />
            <span className="site-header__auth-text">
              {gleamUser ?? 'Войти через Gleam'}
            </span>
          </button>

          <button
            type="button"
            className="site-header__burger"
            aria-label="Открыть меню навигации"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
          >
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
              <path d="M0 1H22M0 8H22M0 15H22" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="site-header__mobile-drawer" role="dialog" aria-modal="true" aria-label="Навигация">
          <button
            type="button"
            className="site-header__mobile-close"
            aria-label="Закрыть меню"
            onClick={() => setMobileMenuOpen(false)}
          >
            ×
          </button>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="site-header__mobile-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

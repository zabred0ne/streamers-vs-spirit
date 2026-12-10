import { useEffect, useState } from 'react';
import { NAV_ITEMS, NAV_ITEMS_LIVE } from '../data/landingData';

interface HeaderProps {
  gleamUser: string | null;
  isLive: boolean;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export function Header({ gleamUser, isLive, onOpenAuth, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = isLive ? NAV_ITEMS_LIVE : NAV_ITEMS;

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
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`site-header__nav-link${
                item.isLiveBadge ? ' site-header__nav-link--live' : ''
              }`}
            >
              <span>{item.label}</span>
              {item.isLiveBadge && (
                <span className="site-header__live-badge" translate="no">
                  <img
                    src="./assets/icon-live-dot.svg"
                    alt=""
                    width={6}
                    height={6}
                    aria-hidden="true"
                    className="site-header__live-dot"
                  />
                  <span className="site-header__live-text">LIVE</span>
                </span>
              )}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          {gleamUser ? (
            <div className="site-header__user">
              <button
                type="button"
                className="site-header__profile"
                onClick={onOpenAuth}
                aria-label={`Профиль Gleam: ${gleamUser}`}
              >
                <img
                  src="./assets/avatar-user.png"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  className="site-header__avatar"
                />
                <span className="site-header__username" translate="no">
                  {gleamUser}
                </span>
              </button>

              <span className="site-header__user-divider" aria-hidden="true" />

              <button
                type="button"
                className="site-header__logout"
                onClick={onLogout}
                aria-label="Выйти из Gleam"
                title="Выйти"
              >
                <img
                  src="./assets/icon-logout.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                  className="site-header__logout-icon"
                />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="site-header__auth"
              onClick={onOpenAuth}
              aria-label="Войти через Gleam"
            >
              <img
                src="./assets/icon-gleam.svg"
                alt=""
                width={24}
                height={24}
                aria-hidden="true"
                className="site-header__auth-icon"
              />
              <span className="site-header__auth-text">Войти через Gleam</span>
            </button>
          )}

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
        <div
          className="site-header__mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Навигация"
        >
          <button
            type="button"
            className="site-header__mobile-close"
            aria-label="Закрыть меню"
            onClick={() => setMobileMenuOpen(false)}
          >
            ×
          </button>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="site-header__mobile-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>{item.label}</span>
              {item.isLiveBadge && (
                <span className="site-header__live-badge" translate="no">
                  <img
                    src="./assets/icon-live-dot.svg"
                    alt=""
                    width={6}
                    height={6}
                    aria-hidden="true"
                    className="site-header__live-dot"
                  />
                  <span className="site-header__live-text">LIVE</span>
                </span>
              )}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

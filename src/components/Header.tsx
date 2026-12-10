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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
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
            <span className="site-header__burger-icon" aria-hidden="true">
              <span className="site-header__burger-bar site-header__burger-bar--top" />
              <span className="site-header__burger-bar site-header__burger-bar--bottom" />
            </span>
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
          <div className="site-header__mobile-top">
            <a
              href="#top"
              className="site-header__logo"
              aria-label="MyCSGO × Team Spirit — на главную"
              onClick={() => setMobileMenuOpen(false)}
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

            <button
              type="button"
              className="site-header__mobile-close"
              aria-label="Закрыть меню"
              onClick={() => setMobileMenuOpen(false)}
            >
              <img
                src="./assets/icon-close.svg"
                alt=""
                width={24}
                height={24}
                aria-hidden="true"
                className="site-header__mobile-close-icon"
              />
            </button>
          </div>

          <nav className="site-header__mobile-nav" aria-label="Мобильная навигация">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="site-header__mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="site-header__mobile-link-text">{item.label}</span>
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

          <div className="site-header__mobile-footer">
            {gleamUser ? (
              <div className="site-header__mobile-user">
                <button
                  type="button"
                  className="site-header__profile"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth();
                  }}
                >
                  <img
                    src="./assets/avatar-user.png"
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden="true"
                    className="site-header__avatar"
                  />
                  <span translate="no">{gleamUser}</span>
                </button>
                <span className="site-header__user-divider" aria-hidden="true" />
                <button
                  type="button"
                  className="site-header__logout"
                  aria-label="Выйти из Gleam"
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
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
                className="site-header__mobile-auth"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
              >
                <img
                  src="./assets/icon-gleam.svg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  className="site-header__auth-icon"
                />
                <span>Войти через Gleam</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

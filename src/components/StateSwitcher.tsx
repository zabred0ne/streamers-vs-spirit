import { useEffect, useState } from 'react';

interface StateSwitcherProps {
  isLoggedIn: boolean;
  isLive: boolean;
  isPredictionSaved: boolean;
  isLeaderboardFilled: boolean;
  onToggleLoggedIn: () => void;
  onToggleLive: () => void;
  onTogglePredictionSaved: () => void;
  onToggleLeaderboardFilled: () => void;
  onResetAll: () => void;
}

export function StateSwitcher({
  isLoggedIn,
  isLive,
  isPredictionSaved,
  isLeaderboardFilled,
  onToggleLoggedIn,
  onToggleLive,
  onTogglePredictionSaved,
  onToggleLeaderboardFilled,
  onResetAll,
}: StateSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  const activeCount =
    Number(isLoggedIn) +
    Number(isLive) +
    Number(isPredictionSaved) +
    Number(isLeaderboardFilled);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <aside className="state-switcher" aria-label="Переключатель состояний макета">
      {isOpen && (
        <div className="state-switcher__panel" role="region" aria-label="Состояния интерфейса">
          <div className="state-switcher__header">
            <span className="state-switcher__title">Состояния</span>
            {activeCount > 0 && (
              <button
                type="button"
                className="state-switcher__reset"
                onClick={onResetAll}
              >
                Сбросить
              </button>
            )}
          </div>

          <div className="state-switcher__list">
            <button
              type="button"
              role="switch"
              aria-checked={isLoggedIn}
              className={`state-switcher__item${isLoggedIn ? ' state-switcher__item--on' : ''}`}
              onClick={onToggleLoggedIn}
            >
              <span className="state-switcher__item-label">Меню: залогинен</span>
              <span className="state-switcher__track" aria-hidden="true">
                <span className="state-switcher__thumb" />
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={isLive}
              className={`state-switcher__item${isLive ? ' state-switcher__item--on' : ''}`}
              onClick={onToggleLive}
            >
              <span className="state-switcher__item-label">Трансляция LIVE</span>
              <span className="state-switcher__track" aria-hidden="true">
                <span className="state-switcher__thumb" />
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={isPredictionSaved}
              className={`state-switcher__item${isPredictionSaved ? ' state-switcher__item--on' : ''}`}
              onClick={onTogglePredictionSaved}
            >
              <span className="state-switcher__item-label">Прогноз сохранён</span>
              <span className="state-switcher__track" aria-hidden="true">
                <span className="state-switcher__thumb" />
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={isLeaderboardFilled}
              className={`state-switcher__item${isLeaderboardFilled ? ' state-switcher__item--on' : ''}`}
              onClick={onToggleLeaderboardFilled}
            >
              <span className="state-switcher__item-label">Лидерборд заполнен</span>
              <span className="state-switcher__track" aria-hidden="true">
                <span className="state-switcher__thumb" />
              </span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`state-switcher__trigger${isOpen ? ' state-switcher__trigger--open' : ''}`}
        aria-expanded={isOpen}
        aria-label="Открыть переключатель состояний макета"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="state-switcher__dot" aria-hidden="true" />
        <span>Состояния</span>
        {activeCount > 0 && (
          <span className="state-switcher__count" aria-hidden="true">
            {activeCount}
          </span>
        )}
      </button>
    </aside>
  );
}

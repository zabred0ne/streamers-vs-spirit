import { useEffect, useState, type FormEvent } from 'react';
import { ActionButton } from './ActionButton';

interface GleamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: (nickname: string) => void;
}

export function GleamModal({ isOpen, onClose, onAuthenticated }: GleamModalProps) {
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = nickname.trim();
    if (!trimmed) return;
    onAuthenticated(trimmed);
    setNickname('');
    setEmail('');
    onClose();
  };

  return (
    <div className="gleam-modal" role="dialog" aria-modal="true" aria-labelledby="gleam-modal-title">
      <div className="gleam-modal__backdrop" onClick={onClose} aria-hidden="true" />

      <div className="gleam-modal__dialog">
        <div className="gleam-modal__header">
          <div className="gleam-modal__brand">
            <img
              src="./assets/icon-gleam.svg"
              alt=""
              width={28}
              height={28}
              aria-hidden="true"
              className="gleam-modal__icon"
            />
            <h2 id="gleam-modal-title" className="gleam-modal__title">
              Вход через <span translate="no">Gleam</span>
            </h2>
          </div>

          <button
            type="button"
            className="gleam-modal__close"
            aria-label="Закрыть окно входа"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <p className="gleam-modal__description">
          Авторизуйся, чтобы привязать предикты, участвовать в таблице лидеров и розыгрыше скинов.
        </p>

        <form className="gleam-modal__form" onSubmit={handleSubmit}>
          <div className="gleam-modal__field">
            <label htmlFor="gleam-nickname" className="gleam-modal__label">
              Никнейм
            </label>
            <input
              id="gleam-nickname"
              name="nickname"
              type="text"
              required
              autoComplete="username"
              spellCheck={false}
              placeholder="Например, s1mple…"
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              className="gleam-modal__input"
            />
          </div>

          <div className="gleam-modal__field">
            <label htmlFor="gleam-email" className="gleam-modal__label">
              Email для Gleam
            </label>
            <input
              id="gleam-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              spellCheck={false}
              placeholder="player@example.com…"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="gleam-modal__input"
            />
          </div>

          <div className="gleam-modal__actions">
            <ActionButton type="submit" variant="primary" className="gleam-modal__submit">
              Продолжить
            </ActionButton>
          </div>
        </form>
      </div>
    </div>
  );
}

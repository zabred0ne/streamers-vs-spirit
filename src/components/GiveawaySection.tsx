import type { CSSProperties } from 'react';
import { GIVEAWAY_SKINS } from '../data/landingData';
import { useReveal } from '../hooks/useReveal';
import { ActionButton } from './ActionButton';

interface GiveawaySectionProps {
  onParticipate: () => void;
  onNotify: (message: string) => void;
}

const PROMO_CODE = 'BO3';

export function GiveawaySection({ onParticipate, onNotify }: GiveawaySectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const gridReveal = useReveal<HTMLDivElement>({ threshold: 0.08 });

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      onNotify(`Промокод ${PROMO_CODE} скопирован в буфер обмена`);
    } catch {
      onNotify(`Введи промокод ${PROMO_CODE} латиницей при пополнении MyCSGO`);
    }
  };

  return (
    <section
      id="giveaway"
      className="section giveaway"
      aria-labelledby="giveaway-heading"
    >
      <div
        ref={headerReveal.ref}
        className={`section__header reveal${headerReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <div className="section__title-group">
          <p className="section__eyebrow section__eyebrow--cyan">
            дополнительные награды
          </p>
          <h2 id="giveaway-heading" className="section__title">
            розыгрыш скинов в <span translate="no">gleam</span>
          </h2>
        </div>

        <p className="section__subtitle giveaway__subtitle">
          Ножи и скины разыгрываем в <span translate="no">Gleam</span> среди тех, кто пополнил
          баланс <span translate="no">MyCSGO</span> с кодом{' '}
          <span translate="no">BO3</span>. Код вводи латиницей.
        </p>

        <div className="giveaway__actions">
          <ActionButton variant="primary" onClick={onParticipate}>
            Принять участие
          </ActionButton>
          <ActionButton variant="secondary" showCopyIcon onClick={handleCopyPromo}>
            Скопировать промо bo3
          </ActionButton>
        </div>
      </div>

      <div
        ref={gridReveal.ref}
        className={`giveaway__grid reveal${gridReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        {GIVEAWAY_SKINS.map((skin, index) => {
          const col = index % 5;
          const row = Math.floor(index / 5);
          const waveDelay = (col + row) * 48;

          return (
            <article
              key={skin.id}
              className="skin-card"
              style={{ '--reveal-delay': `${waveDelay}ms` } as CSSProperties}
            >
              <span className="skin-card__float" translate="no">
                {skin.float}
              </span>

              <div className="skin-card__media">
                <img
                  src={skin.image}
                  alt={`${skin.weapon} — ${skin.name} (${skin.float})`}
                  width={256}
                  height={192}
                  loading="lazy"
                  className="skin-card__image"
                />
              </div>

              <div className="skin-card__info">
                <p className="skin-card__weapon">{skin.weapon}</p>
                <h3 className="skin-card__name">{skin.name}</h3>
              </div>

              <span
                className={`skin-card__rarity skin-card__rarity--${skin.rarity}`}
                aria-hidden="true"
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}

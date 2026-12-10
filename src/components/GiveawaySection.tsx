import { useRef, useState, type CSSProperties } from 'react';
import { GIVEAWAY_SKINS } from '../data/landingData';
import { useReveal } from '../hooks/useReveal';
import { ActionButton } from './ActionButton';

interface GiveawaySectionProps {
  onParticipate: () => void;
  onNotify: (message: string) => void;
}

const PROMO_CODE = 'BO3';

export function GiveawaySection({ onParticipate, onNotify }: GiveawaySectionProps) {
  const [activeSkin, setActiveSkin] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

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

  const handleCarouselScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(GIVEAWAY_SKINS.length - 1, index));
    setActiveSkin(clamped);
  };

  const handleDotClick = (index: number) => {
    const track = trackRef.current;
    setActiveSkin(index);
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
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
            <span className="giveaway__promo-desktop">Скопировать промо bo3</span>
            <span className="giveaway__promo-mobile">Скопировать промо</span>
          </ActionButton>
        </div>
      </div>

      <div
        ref={gridReveal.ref}
        className={`giveaway__showcase reveal${gridReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <div
          ref={trackRef}
          className="giveaway__grid"
          onScroll={handleCarouselScroll}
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

        <div
          className="giveaway__dots carousel-dots"
          role="tablist"
          aria-label="Выбор скина в розыгрыше"
        >
          {GIVEAWAY_SKINS.map((skin, index) => (
            <button
              key={skin.id}
              type="button"
              role="tab"
              aria-selected={activeSkin === index}
              aria-label={`Скин ${index + 1}: ${skin.weapon} ${skin.name}`}
              className={`carousel-dots__dot${
                activeSkin === index ? ' carousel-dots__dot--active-cyan' : ''
              }`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

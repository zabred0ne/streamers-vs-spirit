import type { CSSProperties } from 'react';
import { MECHANICS_LIST } from '../data/landingData';
import { useReveal } from '../hooks/useReveal';

export function MechanicsSection() {
  const headerReveal = useReveal<HTMLDivElement>();
  const gridReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="mechanics"
      className="section mechanics"
      aria-labelledby="mechanics-heading"
    >
      <div
        ref={headerReveal.ref}
        className={`section__title-group reveal${headerReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <p className="section__eyebrow section__eyebrow--orange">
          уникальные правила игры
        </p>
        <h2 id="mechanics-heading" className="section__title">
          механики усложнения
        </h2>
      </div>

      <div
        ref={gridReveal.ref}
        className={`mechanics__grid reveal${gridReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        {MECHANICS_LIST.map((item, index) => (
          <article
            key={item.id}
            className="mechanic-card"
            style={{ '--reveal-delay': `${index * 75}ms` } as CSSProperties}
          >
            <div className="mechanic-card__media" aria-hidden="true">
              <div
                className={`mechanic-card__image-wrap${
                  item.tilted ? ' mechanic-card__image-wrap--tilted' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt=""
                  width={100}
                  height={100}
                  loading="lazy"
                  className="mechanic-card__image"
                />
              </div>
            </div>

            <h3 className="mechanic-card__condition">
              {item.conditionLine1}
              <br />
              {item.conditionLine2}
            </h3>

            <img
              src="./assets/icon-double-arrow-down.svg"
              alt=""
              width={32}
              height={32}
              aria-hidden="true"
              className="mechanic-card__arrow"
            />

            <p className="mechanic-card__effect">{item.effect}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

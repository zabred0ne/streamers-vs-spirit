import type { CSSProperties } from 'react';
import { SOCIAL_GROUPS } from '../data/landingData';
import { useReveal } from '../hooks/useReveal';

export function StreamSection() {
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      id="stream"
      ref={ref}
      className={`section stream reveal${isVisible ? ' reveal--visible' : ''}`}
      aria-label="Прямая трансляция и социальные сети"
    >
      <div className="stream__player" role="region" aria-label="Окно трансляции">
        <img
          src="./assets/icon-twitch.svg"
          alt=""
          width={55}
          height={64}
          aria-hidden="true"
          className="stream__icon"
        />
        <p className="stream__label">Скоро здесь появится трансляция</p>
      </div>

      <div className="stream__socials">
        {SOCIAL_GROUPS.map((group, index) => (
          <div
            key={group.id}
            className="social-group"
            style={{ '--reveal-delay': `${140 + index * 80}ms` } as CSSProperties}
          >
            <p className="social-group__title">{group.title}</p>
            <div className="social-group__links">
              {group.links.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="social-group__link"
                >
                  <img
                    src={social.icon}
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden="true"
                    className="social-group__icon"
                  />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

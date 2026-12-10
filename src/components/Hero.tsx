import { useEffect, useState } from 'react';
import { ActionButton } from './ActionButton';

// Target match start: 20 December 2026, 18:00 MSK (UTC+3)
const TARGET_TIMESTAMP = new Date('2026-12-20T18:00:00+03:00').getTime();

function formatCountdown(targetMs: number): string {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (value: number) => String(value).padStart(2, '0');
  return `${pad(days)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

interface HeroProps {
  isLive: boolean;
}

export function Hero({ isLive }: HeroProps) {
  const [countdown, setCountdown] = useState<string>(() => formatCountdown(TARGET_TIMESTAMP));

  useEffect(() => {
    if (isLive) return;
    const timer = window.setInterval(() => {
      setCountdown(formatCountdown(TARGET_TIMESTAMP));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isLive]);

  return (
    <section id="top" className="hero" aria-label="Шоу-матч Стримеры против Киберспортсменов">
      <div className="hero__stage" aria-hidden="true">
        <img
          src="./assets/hero-land-bg.png"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          className="hero__bg-image"
        />

        <img
          src="./assets/hero-land-spirit.png"
          alt=""
          width={960}
          height={627}
          fetchPriority="high"
          className="hero__team-image hero__team-image--spirit"
        />

        <img
          src="./assets/hero-land-streamers.png"
          alt=""
          width={960}
          height={627}
          fetchPriority="high"
          className="hero__team-image hero__team-image--streamers"
        />

        <div className="hero__gradient hero__gradient--left" />
        <div className="hero__gradient hero__gradient--right" />

        <div className="hero__bottom-glow">
          <img
            src="./assets/hero-bottom-glow.svg"
            alt=""
            width={976}
            height={566}
            className="hero__bottom-glow-img"
          />
        </div>

        <div className="hero__gradient hero__gradient--top" />
        <div className="hero__gradient hero__gradient--bottom" />
      </div>

      <div className="hero__content">
        <h1 className="hero__title-group">
          <span className="hero__title-top">стримеры</span>
          <span className="hero__title-vs" translate="no">
            VS
          </span>
          <span className="hero__title-bottom">киберспортсмены</span>
        </h1>

        <p className="hero__subtitle">
          Команда стримеров от{' '}
          <span translate="no">MyCSGO</span> поборется за $20&nbsp;000 против академии{' '}
          <span translate="no">Team Spirit</span> в шоу-матче в формате{' '}
          <span translate="no">Bo3</span>.
        </p>

        <div className="hero__actions">
          <ActionButton variant="danger" wide href="#predictions">
            <span className="hero__cta-desktop">сделать предсказание</span>
            <span className="hero__cta-mobile">предсказания</span>
          </ActionButton>
          <ActionButton variant="primary" wide href="#giveaway">
            <span className="hero__cta-desktop">участвовать в розыгрыше</span>
            <span className="hero__cta-mobile">розыгрыш</span>
          </ActionButton>
        </div>

        <div
          className="hero__timer"
          aria-label={isLive ? 'Трансляция идёт в прямом эфире' : 'Обратный отсчёт до начала матча'}
        >
          {isLive ? (
            <p className="hero__timer-value hero__timer-value--live" translate="no">
              LIVE
            </p>
          ) : (
            <time className="hero__timer-value" dateTime="2026-12-20T18:00:00+03:00">
              {countdown}
            </time>
          )}
          <p className="hero__timer-date">20 декабря, воскресенье, 18:00 МСК</p>
        </div>
      </div>
    </section>
  );
}

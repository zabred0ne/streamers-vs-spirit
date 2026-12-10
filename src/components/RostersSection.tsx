import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import {
  SPIRIT_ROSTER,
  STREAMERS_ROSTER,
  type PlayerItem,
} from '../data/landingData';
import { useReveal } from '../hooks/useReveal';

function PlayerCard({ player, revealDelay }: { player: PlayerItem; revealDelay: number }) {
  const isStreamers = player.team === 'streamers';
  const cardRef = useRef<HTMLElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== 'mouse') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
      const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
      const nx = px - 0.5;
      const ny = py - 0.5;

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = window.requestAnimationFrame(() => {
        card.classList.add('player-card--interacting');

        const rotateX = -ny * 9;
        const rotateY = nx * 10;
        const shiftX = nx * 5;
        const shiftY = ny * 5;

        card.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(
          2,
        )}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
          2,
        )}deg) scale3d(1.03, 1.03, 1.03)`;

        if (photoRef.current) {
          const photoShiftX = -nx * 8;
          const photoShiftY = -ny * 6;
          photoRef.current.style.transform = `translate3d(calc(-50% + ${photoShiftX.toFixed(
            2,
          )}px), ${photoShiftY.toFixed(2)}px, 0) scale(1.045)`;
        }

        if (headerRef.current) {
          headerRef.current.style.transform = `translate3d(${(nx * 4).toFixed(2)}px, ${(
            ny * 3
          ).toFixed(2)}px, 12px)`;
        }

        if (nameRef.current) {
          nameRef.current.style.transform = `translate3d(${(nx * 7).toFixed(2)}px, ${(
            ny * 5
          ).toFixed(2)}px, 22px)`;
        }

        if (glareRef.current) {
          const glareColor = isStreamers
            ? 'rgba(255, 178, 108, 0.36)'
            : 'rgba(148, 232, 255, 0.36)';
          const glareMid = isStreamers
            ? 'rgba(255, 107, 44, 0.14)'
            : 'rgba(19, 205, 255, 0.14)';
          glareRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(
            1,
          )}% ${(py * 100).toFixed(
            1,
          )}%, ${glareColor} 0%, ${glareMid} 34%, rgba(255, 255, 255, 0) 70%)`;
        }
      });
    },
    [isStreamers],
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const card = cardRef.current;
    if (!card) return;
    card.classList.remove('player-card--interacting');
    card.style.transform = '';

    if (photoRef.current) {
      photoRef.current.style.transform = '';
    }
    if (headerRef.current) {
      headerRef.current.style.transform = '';
    }
    if (nameRef.current) {
      nameRef.current.style.transform = '';
    }
  }, []);

  return (
    <div
      className="player-card-slot"
      style={{ '--reveal-delay': `${revealDelay}ms` } as CSSProperties}
    >
      <article
        ref={cardRef}
        className={`player-card ${
          isStreamers ? 'player-card--streamers' : 'player-card--spirit'
        }`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="player-card__surface">
          <div
            ref={photoRef}
            className="player-card__photo-wrap"
            style={{ width: `${player.photoWidth}px`, height: `${player.photoHeight}px` }}
          >
            <img
              src={player.photo}
              alt={`Игрок ${player.name} — ${isStreamers ? 'Team MyCSGO' : 'Team Spirit Academy'}`}
              width={player.photoWidth}
              height={player.photoHeight}
              loading="lazy"
              className="player-card__photo"
            />
          </div>
          <div ref={glareRef} className="player-card__glare" aria-hidden="true" />
        </div>

        <div ref={headerRef} className="player-card__header">
          <div className="player-card__type-wrap">
            <span className="player-card__type" translate="no">
              {isStreamers ? 'STREAMERS' : 'professionals'}
            </span>
            <img
              src={
                isStreamers
                  ? './assets/roster-stripes-orange.svg'
                  : './assets/roster-stripes-slate.svg'
              }
              alt=""
              width={52}
              height={5}
              aria-hidden="true"
              className="player-card__stripes"
            />
          </div>
          <span className="player-card__team" translate="no">
            {isStreamers ? 'TEAM MYCSGO' : 'TEAM spirit'}
          </span>
        </div>

        <h3 ref={nameRef} className="player-card__name" translate="no">
          {player.name}
        </h3>
      </article>
    </div>
  );
}

type RosterTeamTab = 'streamers' | 'spirit';

export function RostersSection() {
  const [mobileTeam, setMobileTeam] = useState<RosterTeamTab>('streamers');
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselTrackRef = useRef<HTMLDivElement | null>(null);

  const headerReveal = useReveal<HTMLDivElement>();
  const gridReveal = useReveal<HTMLDivElement>({ threshold: 0.08 });

  const mobilePlayers = mobileTeam === 'streamers' ? STREAMERS_ROSTER : SPIRIT_ROSTER;

  const handleTeamSwitch = (nextTeam: RosterTeamTab) => {
    setMobileTeam(nextTeam);
    setActiveSlide(0);
    if (carouselTrackRef.current) {
      carouselTrackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const handleCarouselScroll = () => {
    const track = carouselTrackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(mobilePlayers.length - 1, index));
    setActiveSlide(clamped);
  };

  const handleDotClick = (index: number) => {
    const track = carouselTrackRef.current;
    setActiveSlide(index);
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
  };

  return (
    <section id="rosters" className="section rosters" aria-labelledby="rosters-heading">
      <div
        ref={headerReveal.ref}
        className={`section__title-group reveal${headerReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <p className="section__eyebrow section__eyebrow--cyan">
          стримеры против киберспортсменов
        </p>
        <h2 id="rosters-heading" className="section__title">
          составы команд
        </h2>
      </div>

      {/* Mobile Team Tabs (visible <= 768px) */}
      <div className="rosters__mobile-tabs tabs tabs--split" role="tablist" aria-label="Выбор команды">
        <button
          type="button"
          role="tab"
          aria-selected={mobileTeam === 'streamers'}
          className={`tabs__item${mobileTeam === 'streamers' ? ' tabs__item--active' : ''}`}
          onClick={() => handleTeamSwitch('streamers')}
        >
          стримеры
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTeam === 'spirit'}
          className={`tabs__item${mobileTeam === 'spirit' ? ' tabs__item--active' : ''}`}
          onClick={() => handleTeamSwitch('spirit')}
        >
          <span translate="no">team spirit</span>
        </button>
      </div>

      {/* Mobile Swipeable Carousel (visible <= 768px) */}
      <div
        className="rosters__mobile-carousel"
        role="tabpanel"
        aria-label={mobileTeam === 'streamers' ? 'Состав команды стримеров' : 'Состав Team Spirit Academy'}
      >
        <div
          ref={carouselTrackRef}
          className="rosters__mobile-track"
          onScroll={handleCarouselScroll}
        >
          {mobilePlayers.map((player) => (
            <div key={player.id} className="rosters__mobile-slide">
              <PlayerCard player={player} revealDelay={0} />
            </div>
          ))}
        </div>

        <div className="carousel-dots" role="tablist" aria-label="Выбор игрока">
          {mobilePlayers.map((player, index) => (
            <button
              key={player.id}
              type="button"
              role="tab"
              aria-selected={activeSlide === index}
              aria-label={`Игрок ${index + 1}: ${player.name}`}
              className={`carousel-dots__dot${
                activeSlide === index
                  ? mobileTeam === 'streamers'
                    ? ' carousel-dots__dot--active-orange'
                    : ' carousel-dots__dot--active-cyan'
                  : ''
              }`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      </div>

      {/* Desktop & Tablet Full 2x5 Grid (visible > 768px) */}
      <div
        ref={gridReveal.ref}
        className={`rosters__grid reveal${gridReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <div className="rosters__row" aria-label="Состав команды стримеров Team MyCSGO">
          {STREAMERS_ROSTER.map((player, index) => (
            <PlayerCard key={player.id} player={player} revealDelay={index * 55} />
          ))}
        </div>

        <div className="rosters__vs" aria-hidden="true">
          <img
            src="./assets/roster-vs.svg"
            alt=""
            width={88}
            height={72}
            loading="lazy"
            className="rosters__vs-img"
          />
        </div>

        <div className="rosters__row" aria-label="Состав команды Team Spirit Academy">
          {SPIRIT_ROSTER.map((player, index) => (
            <PlayerCard
              key={player.id}
              player={player}
              revealDelay={140 + (SPIRIT_ROSTER.length - 1 - index) * 55}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

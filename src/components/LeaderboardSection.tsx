import { useState, type CSSProperties } from 'react';
import {
  LEADERBOARD_ENTRIES,
  LEADERBOARD_PLAYERS_BY_MAP,
  type LeaderboardEntry,
  type MapId,
} from '../data/landingData';
import { useReveal } from '../hooks/useReveal';
import { Tabs } from './Tabs';

const PLACE_END_BY_TIER: Record<LeaderboardEntry['tier'], string> = {
  gold: './assets/slant-gold-right.svg',
  silver: './assets/slant-silver-right.svg',
  bronze: './assets/slant-bronze-right.svg',
  default: './assets/slant-default-right.svg',
};

function RewardIcon({ type }: { type: LeaderboardEntry['iconType'] }) {
  if (type === 'jersey-coins') {
    return (
      <div className="leaderboard-row__reward-icon" aria-hidden="true">
        <div className="leaderboard-row__jersey-wrap">
          <div className="leaderboard-row__jersey-frame">
            <img
              src="./assets/reward-jersey.png"
              alt=""
              width={80}
              height={80}
              loading="lazy"
              className="leaderboard-row__jersey-img"
            />
          </div>
        </div>
        <div className="leaderboard-row__coin-badge">
          <img
            src="./assets/reward-coins.png"
            alt=""
            width={42}
            height={42}
            loading="lazy"
            className="leaderboard-row__coin-img"
          />
        </div>
      </div>
    );
  }

  if (type === 'coins') {
    return (
      <div className="leaderboard-row__reward-icon" aria-hidden="true">
        <div className="leaderboard-row__coin-solo">
          <img
            src="./assets/reward-coins.png"
            alt=""
            width={72}
            height={72}
            loading="lazy"
            className="leaderboard-row__coin-img"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="leaderboard-row__reward-icon" aria-hidden="true">
      <img
        src={type === 'case-high' ? './assets/reward-case-high.png' : './assets/reward-case-low.png'}
        alt=""
        width={58}
        height={58}
        loading="lazy"
        className="leaderboard-row__case-img"
      />
    </div>
  );
}

interface LeaderboardSectionProps {
  isFilled: boolean;
}

export function LeaderboardSection({ isFilled }: LeaderboardSectionProps) {
  const [activeMap, setActiveMap] = useState<MapId>('map-1');
  const [hasSwitchedMap, setHasSwitchedMap] = useState(false);
  const headerReveal = useReveal<HTMLDivElement>();
  const listReveal = useReveal<HTMLOListElement>({ threshold: 0.08 });

  const players = LEADERBOARD_PLAYERS_BY_MAP[activeMap];

  const handleMapChange = (nextMap: MapId) => {
    setActiveMap(nextMap);
    setHasSwitchedMap(true);
  };

  return (
    <section
      id="leaderboard"
      className="section section--narrow leaderboard"
      aria-labelledby="leaderboard-heading"
    >
      <div
        ref={headerReveal.ref}
        className={`section__header reveal${headerReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <div className="section__title-group">
          <p className="section__eyebrow section__eyebrow--orange">
            награды для самых быстрых и точных
          </p>
          <h2 id="leaderboard-heading" className="section__title">
            таблица лидеров
          </h2>
        </div>

        <p className="section__subtitle">
          Таблица обновляется после каждой карты. При равных очках выше тот, кто угадал счёт,
          а затем тот, кто сохранил прогноз раньше.
        </p>
      </div>

      <Tabs
        activeTab={activeMap}
        onChange={handleMapChange}
        ariaLabel="Выбор карты в таблице лидеров"
      />

      <ol
        key={activeMap}
        ref={listReveal.ref}
        className={`leaderboard__list reveal${listReveal.isVisible ? ' reveal--visible' : ''}${
          hasSwitchedMap ? ' leaderboard__list--switching' : ''
        }`}
        role="tabpanel"
        aria-label={`Награды таблицы лидеров (${activeMap})`}
      >
        {LEADERBOARD_ENTRIES.map((entry, index) => {
          const player = isFilled ? players[index] : undefined;

          return (
            <li
              key={entry.place}
              className="leaderboard-row"
              style={{ '--reveal-delay': `${index * 36}ms` } as CSSProperties}
            >
              <div className="leaderboard-row__leading">
                <div
                  className={`leaderboard-row__place${
                    entry.tier !== 'default' ? ` leaderboard-row__place--${entry.tier}` : ''
                  }`}
                >
                  <span className="leaderboard-row__place-body">{entry.place}</span>
                  <img
                    src={PLACE_END_BY_TIER[entry.tier]}
                    alt=""
                    width={16}
                    height={74}
                    aria-hidden="true"
                    className="leaderboard-row__place-end"
                  />
                </div>

                <RewardIcon type={entry.iconType} />

                <p className="leaderboard-row__reward-text">
                  <span className="leaderboard-row__reward-desktop">
                    {entry.prefix ?? ''}
                    <span className="leaderboard-row__reward-accent">{entry.highlight}</span>
                    {entry.suffix}
                  </span>
                  <span className="leaderboard-row__reward-mobile">
                    {entry.mobilePrefix ?? ''}
                    <span className="leaderboard-row__reward-accent">{entry.highlight}</span>
                    {entry.mobileSuffix}
                  </span>
                </p>
              </div>

              {player && (
                <div
                  className={`leaderboard-row__player${
                    entry.tier !== 'default' ? ` leaderboard-row__player--${entry.tier}` : ''
                  }`}
                >
                  <span className="leaderboard-row__avatar" aria-hidden="true">
                    <img
                      src={player.avatar}
                      alt=""
                      width={26}
                      height={26}
                      loading="lazy"
                      className="leaderboard-row__avatar-img"
                    />
                  </span>
                  <span className="leaderboard-row__nickname" translate="no">
                    {player.nickname}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

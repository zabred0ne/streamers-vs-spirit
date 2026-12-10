import { useState, type CSSProperties } from 'react';
import {
  DEFAULT_SAVED_PREDICTION_CODE,
  MAP_EVENTS_BY_MAP,
  MATCH_SCORE_OPTIONS,
  type MapId,
  type MatchScoreOption,
} from '../data/landingData';
import { useReveal } from '../hooks/useReveal';
import { ActionButton } from './ActionButton';
import { Tabs } from './Tabs';

type EventPick = 'less' | 'more';

interface PredictionsSectionProps {
  savedCode: string | null;
  onSavedCodeChange: (code: string | null) => void;
  onNotify: (message: string) => void;
}

const INITIAL_PICKS: Record<MapId, Record<string, EventPick>> = {
  'map-1': {
    'he-kills': 'more',
    'spirit-frags': 'less',
  },
  'map-2': {},
  'map-3': {},
};

const MATCH_DELAYS = [180, 225, 265, 300];
const EVENT_DELAYS = [60, 110, 155, 195, 230];

export function PredictionsSection({
  savedCode,
  onSavedCodeChange,
  onNotify,
}: PredictionsSectionProps) {
  const [selectedScore, setSelectedScore] = useState<MatchScoreOption['id'] | null>(null);
  const [activeMap, setActiveMap] = useState<MapId>('map-1');
  const [hasSwitchedMap, setHasSwitchedMap] = useState(false);
  const [eventPicks, setEventPicks] =
    useState<Record<MapId, Record<string, EventPick>>>(INITIAL_PICKS);

  const topReveal = useReveal<HTMLDivElement>();
  const eventsReveal = useReveal<HTMLDivElement>();

  const currentEvents = MAP_EVENTS_BY_MAP[activeMap];
  const currentMapPicks = eventPicks[activeMap];

  const handleMapChange = (nextMap: MapId) => {
    setActiveMap(nextMap);
    setHasSwitchedMap(true);
  };

  const handleToggleEventPick = (eventId: string, side: EventPick) => {
    setEventPicks((prev) => {
      const mapState = prev[activeMap];
      const nextMapState = { ...mapState };
      if (nextMapState[eventId] === side) {
        delete nextMapState[eventId];
      } else {
        nextMapState[eventId] = side;
      }
      return {
        ...prev,
        [activeMap]: nextMapState,
      };
    });
  };

  const handleSave = () => {
    const totalEventPicks = Object.values(eventPicks).reduce(
      (sum, mapState) => sum + Object.keys(mapState).length,
      0,
    );

    if (!selectedScore && totalEventPicks === 0) {
      onNotify('Выбери счёт матча или хотя бы одно событие на карте');
      return;
    }

    const code = savedCode ?? DEFAULT_SAVED_PREDICTION_CODE;
    onSavedCodeChange(code);
    const scoreSummary = selectedScore ? `счёт ${selectedScore}` : 'без счёта матча';
    onNotify(`Прогноз сохранён (${code}): ${scoreSummary}, событий — ${totalEventPicks}`);
  };

  const handleCopyCode = async () => {
    if (!savedCode) return;
    try {
      await navigator.clipboard.writeText(savedCode);
      onNotify(`Код ${savedCode} скопирован в буфер обмена`);
    } catch {
      onNotify(`Код прогноза: ${savedCode}`);
    }
  };

  return (
    <section
      id="predictions"
      className="section predictions"
      aria-labelledby="predictions-heading"
    >
      <div
        ref={topReveal.ref}
        className={`predictions__top reveal${topReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <div className="section__header section__header--with-icon">
          <div className="predictions__icon" aria-hidden="true">
            <div className="predictions__icon-rotator">
              <div className="predictions__icon-frame">
                <img
                  src="./assets/reward-jersey.png"
                  alt=""
                  width={217}
                  height={217}
                  loading="lazy"
                  className="predictions__icon-img"
                />
              </div>
            </div>
          </div>

          <div className="section__title-group">
            <p className="section__eyebrow section__eyebrow--cyan">
              готов забрать джерси?
            </p>
            <h2 id="predictions-heading" className="section__title">
              получай награды
              <br />
              за предикты
            </h2>
          </div>

          <p className="section__subtitle predictions__subtitle">
            Разыграем джерси с автографами <span translate="no">Team Spirit Academy</span> среди
            угадавших счёт. Лучшие игроки в таблице получат баланс на{' '}
            <span translate="no">MyCSGO</span> и другие бонусы.
          </p>
        </div>

        <div className="match-result" role="group" aria-label="Прогноз итогового счёта матча">
          <span className="match-result__team match-result__team--streamers" translate="no">
            streamers
          </span>

          <div className="match-result__options">
            {MATCH_SCORE_OPTIONS.map((option, index) => {
              const isActive = selectedScore === option.id;
              const optionClasses = [
                'match-result__option',
                `match-result__option--${option.side}`,
                isActive ? 'match-result__option--active' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Счёт ${option.score}, множитель ${option.odds}`}
                  className={optionClasses}
                  style={{ '--reveal-delay': `${MATCH_DELAYS[index] ?? 180}ms` } as CSSProperties}
                  onClick={() =>
                    setSelectedScore((current) => (current === option.id ? null : option.id))
                  }
                >
                  <span className="match-result__surface">
                    <span className="match-result__score">{option.score}</span>
                    <span className="match-result__odds">{option.odds}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <span className="match-result__team match-result__team--spirit" translate="no">
            Team Spirit
          </span>
        </div>
      </div>

      <div className="subtitle-divider" aria-hidden="true">
        <span className="subtitle-divider__line subtitle-divider__line--left" />
        <span className="subtitle-divider__text">СОБЫТИЯ на картах</span>
        <span className="subtitle-divider__line subtitle-divider__line--right" />
      </div>

      <div
        ref={eventsReveal.ref}
        className={`map-events reveal${eventsReveal.isVisible ? ' reveal--visible' : ''}`}
      >
        <Tabs
          activeTab={activeMap}
          onChange={handleMapChange}
          ariaLabel="Выбор карты для событий"
        />

        <div
          key={activeMap}
          className={`map-events__list${hasSwitchedMap ? ' map-events__list--switching' : ''}`}
          role="tabpanel"
          aria-label={`События: ${activeMap}`}
        >
          {currentEvents.map((eventItem, index) => {
            const pick = currentMapPicks[eventItem.id];
            const isLessActive = pick === 'less';
            const isMoreActive = pick === 'more';
            const compactLess = eventItem.lessLabel.replace(/^МЕНЬШЕ\s+/i, '< ');
            const compactMore = eventItem.moreLabel.replace(/^БОЛЬШЕ\s+/i, '> ');

            return (
              <div
                key={eventItem.id}
                className="event-row"
                style={{ '--reveal-delay': `${EVENT_DELAYS[index] ?? 0}ms` } as CSSProperties}
              >
                <button
                  type="button"
                  aria-pressed={isLessActive}
                  aria-label={`${eventItem.title}: ${eventItem.lessLabel} (${eventItem.lessOdds})`}
                  className={`event-row__choice event-row__choice--less${
                    isLessActive ? ' event-row__choice--active-less' : ''
                  }`}
                  onClick={() => handleToggleEventPick(eventItem.id, 'less')}
                >
                  <span className="event-row__surface">
                    <span className="event-row__label">
                      <span className="event-row__label-desktop">{eventItem.lessLabel}</span>
                      <span className="event-row__label-mobile">{compactLess}</span>
                    </span>
                    <span className="event-row__odds">{eventItem.lessOdds}</span>
                  </span>
                </button>

                <p className="event-row__title">{eventItem.title}</p>

                <button
                  type="button"
                  aria-pressed={isMoreActive}
                  aria-label={`${eventItem.title}: ${eventItem.moreLabel} (${eventItem.moreOdds})`}
                  className={`event-row__choice event-row__choice--more${
                    isMoreActive ? ' event-row__choice--active-more' : ''
                  }`}
                  onClick={() => handleToggleEventPick(eventItem.id, 'more')}
                >
                  <span className="event-row__surface">
                    <span className="event-row__label">
                      <span className="event-row__label-desktop">{eventItem.moreLabel}</span>
                      <span className="event-row__label-mobile">{compactMore}</span>
                    </span>
                    <span className="event-row__odds">{eventItem.moreOdds}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <p className="map-events__hint">
          Чем реже выбирают вариант, тем больше очков он приносит.
        </p>

        <ActionButton variant="primary" onClick={handleSave}>
          сохранить прогноз
        </ActionButton>

        {savedCode && (
          <div className="prediction-saved" role="status" aria-live="polite">
            <button
              type="button"
              className="prediction-saved__code-btn"
              onClick={handleCopyCode}
              aria-label={`Скопировать код прогноза ${savedCode}`}
            >
              <span className="prediction-saved__code" translate="no">
                {savedCode}
              </span>
              <span className="prediction-saved__copy-icon" aria-hidden="true">
                <img
                  src="./assets/icon-copy.svg"
                  alt=""
                  width={48}
                  height={47}
                  className="prediction-saved__copy-img"
                />
              </span>
            </button>

            <p className="prediction-saved__text">
              Задание в <span translate="no">Gleam</span> засчитается автоматически. Если через пару
              минут оно не отмечено, вставь этот номер в поле задания.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

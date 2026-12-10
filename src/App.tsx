import { useCallback, useEffect, useRef, useState } from 'react';
import { GiveawaySection } from './components/GiveawaySection';
import { GleamModal } from './components/GleamModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LeaderboardSection } from './components/LeaderboardSection';
import { MechanicsSection } from './components/MechanicsSection';
import { PredictionsSection } from './components/PredictionsSection';
import { RostersSection } from './components/RostersSection';
import { StateSwitcher } from './components/StateSwitcher';
import { StreamSection } from './components/StreamSection';
import {
  DEFAULT_DEMO_USER,
  DEFAULT_SAVED_PREDICTION_CODE,
} from './data/landingData';
import { useReveal } from './hooks/useReveal';

function readInitialQueryFlag(param: string): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const value = params.get(param);
  return value === '1' || value === 'true';
}

function SectionDivider() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({
    threshold: 0.5,
    rootMargin: '0px 0px -24px 0px',
  });
  return (
    <div
      ref={ref}
      className={`page__divider page__divider--reveal${isVisible ? ' reveal--visible' : ''}`}
      aria-hidden="true"
    />
  );
}

export function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [gleamUser, setGleamUser] = useState<string | null>(() =>
    readInitialQueryFlag('auth') ? DEFAULT_DEMO_USER : null,
  );
  const [isLive, setIsLive] = useState<boolean>(() => readInitialQueryFlag('live'));
  const [savedCode, setSavedCode] = useState<string | null>(() =>
    readInitialQueryFlag('saved') ? DEFAULT_SAVED_PREDICTION_CODE : null,
  );
  const [isLeaderboardFilled, setIsLeaderboardFilled] = useState<boolean>(() =>
    readInitialQueryFlag('filled'),
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleAuthenticated = useCallback(
    (nickname: string) => {
      setGleamUser(nickname);
      showToast(`Добро пожаловать, ${nickname}! Gleam подключён`);
    },
    [showToast],
  );

  const handleLogout = useCallback(() => {
    setGleamUser(null);
    showToast('Вы вышли из аккаунта Gleam');
  }, [showToast]);

  return (
    <div className="page">
      <a href="#main-content" className="skip-link">
        Перейти к основному содержанию
      </a>

      <Header
        gleamUser={gleamUser}
        isLive={isLive}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <Hero isLive={isLive} />

      <main id="main-content" className="page__main">
        {isLive && (
          <>
            <StreamSection key="stream-live-top" />
            <SectionDivider />
          </>
        )}

        <PredictionsSection
          savedCode={savedCode}
          onSavedCodeChange={setSavedCode}
          onNotify={showToast}
        />

        <SectionDivider />

        <LeaderboardSection isFilled={isLeaderboardFilled} />

        <SectionDivider />

        <RostersSection />

        <SectionDivider />

        <MechanicsSection />

        <SectionDivider />

        <GiveawaySection
          onParticipate={() => setAuthModalOpen(true)}
          onNotify={showToast}
        />

        {!isLive && (
          <>
            <SectionDivider />
            <StreamSection key="stream-default-bottom" />
          </>
        )}

        <footer className="site-footer">
          <p className="site-footer__text">
            <span translate="no">Counter-Strike 2</span> и <span translate="no">CS2</span>{' '}
            являются товарными знаками <span translate="no">Valve Corporation</span>.
            <br />
            Это мероприятие не связано с <span translate="no">Valve Corporation</span> и не
            одобрено ею.
          </p>
        </footer>
      </main>

      <GleamModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />

      <StateSwitcher
        isLoggedIn={Boolean(gleamUser)}
        isLive={isLive}
        isPredictionSaved={Boolean(savedCode)}
        isLeaderboardFilled={isLeaderboardFilled}
        onToggleLoggedIn={() =>
          setGleamUser((current) => (current ? null : DEFAULT_DEMO_USER))
        }
        onToggleLive={() => setIsLive((current) => !current)}
        onTogglePredictionSaved={() =>
          setSavedCode((current) => (current ? null : DEFAULT_SAVED_PREDICTION_CODE))
        }
        onToggleLeaderboardFilled={() => setIsLeaderboardFilled((current) => !current)}
        onResetAll={() => {
          setGleamUser(null);
          setIsLive(false);
          setSavedCode(null);
          setIsLeaderboardFilled(false);
        }}
      />

      <div
        role="status"
        aria-live="polite"
        className={`toast${toastMessage ? ' toast--visible' : ''}`}
      >
        {toastMessage}
      </div>
    </div>
  );
}

export default App;

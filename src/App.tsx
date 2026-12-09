import { useCallback, useEffect, useRef, useState } from 'react';
import { GiveawaySection } from './components/GiveawaySection';
import { GleamModal } from './components/GleamModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LeaderboardSection } from './components/LeaderboardSection';
import { MechanicsSection } from './components/MechanicsSection';
import { PredictionsSection } from './components/PredictionsSection';
import { RostersSection } from './components/RostersSection';
import { StreamSection } from './components/StreamSection';
import { useReveal } from './hooks/useReveal';

function SectionDivider() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.5, rootMargin: '0px 0px -24px 0px' });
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
  const [gleamUser, setGleamUser] = useState<string | null>(null);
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

  return (
    <div className="page">
      <a href="#main-content" className="skip-link">
        Перейти к основному содержанию
      </a>

      <Header gleamUser={gleamUser} onOpenAuth={() => setAuthModalOpen(true)} />

      <Hero />

      <main id="main-content" className="page__main">
        <PredictionsSection onNotify={showToast} />

        <SectionDivider />

        <LeaderboardSection />

        <SectionDivider />

        <RostersSection />

        <SectionDivider />

        <MechanicsSection />

        <SectionDivider />

        <GiveawaySection
          onParticipate={() => setAuthModalOpen(true)}
          onNotify={showToast}
        />

        <SectionDivider />

        <StreamSection />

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

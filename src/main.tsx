import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/reset.css';
import './styles/layout.css';
import './styles/hero.css';
import './styles/predictions.css';
import './styles/leaderboard.css';
import './styles/rosters.css';
import './styles/mechanics.css';
import './styles/giveaway.css';
import './styles/stream.css';
import './styles/modal.css';
import './styles/motion.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import './style.css';
import { renderSynoptic } from './synoptic';
import { startClock } from './sim';
import { startBeamStatus } from './beamstatus';

// Theme toggle
const root = document.documentElement;
const saved = localStorage.getItem('theme');
if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
document.getElementById('theme-toggle')!.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

renderSynoptic(document.getElementById('synoptic')!);
startClock();
startBeamStatus();


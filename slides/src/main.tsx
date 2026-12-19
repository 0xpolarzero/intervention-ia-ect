import { createRoot } from 'react-dom/client';
import { App } from './App';
import './theme/global.css';
import './reader/reader.css';

// Avenir Next is a macOS system font (nothing is fetched). Waiting for it keeps the
// first projected frame final and lets titles measure their real width.
void Promise.race([
  document.fonts.load('500 84px "Avenir Next"').then(() => document.fonts.ready),
  new Promise((r) => setTimeout(r, 1500)),
]).then(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});

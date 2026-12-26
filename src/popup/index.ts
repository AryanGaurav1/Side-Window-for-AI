import { detectProviderFromUrl } from '../providers/registry';

const dot = document.getElementById('status-dot') as HTMLElement;
const text = document.getElementById('status-text') as HTMLElement;

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = tabs[0]?.url ?? '';
  const detected = detectProviderFromUrl(url);
  if (!detected) {
    text.textContent = 'Open ChatGPT, Claude, or Gemini to use';
    return;
  }
  dot.style.background = detected.accent;
  text.textContent = `Active on ${detected.name} (auto-detected)`;
  document.querySelector(`.site[data-site="${detected.id}"]`)?.classList.add('active');
});

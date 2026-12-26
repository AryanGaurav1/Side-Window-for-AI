import { provider } from '../../providers';
import { type PageSelection, readSelection } from '../page';
import { createSparkIcon, isOurs, mount, placeNear } from '../ui';
import { type AskBox, openAskBox } from './askBox';
import { prepare } from './sideFrame';

export function startAskButton(): void {
  let bubble: HTMLElement | null = null;
  let current: PageSelection | null = null;
  let box: AskBox | null = null;
  let pointerDown = false;
  let timer = 0;

  const hide = () => { bubble?.remove(); bubble = null; current = null; };

  const update = () => {
    if (box || pointerDown) return;
    hide();
    const selected = readSelection();
    if (!selected) return;
    current = selected;
    prepare().catch((error) => console.error(`[Side Window for ${provider.name}]`, error));
    bubble = mount('');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bubble';
    button.append(createSparkIcon(), 'Ask Side Window');
    button.setAttribute('aria-label', `Ask Side Window about this ${provider.name} text`);
    button.addEventListener('mousedown', (e) => e.preventDefault());
    button.addEventListener('click', () => {
      hide();
      box = openAskBox(selected, () => { box = null; });
    });
    bubble.append(button);
    placeNear(bubble, selected.range);
  };
  const updateSoon = () => { clearTimeout(timer); timer = window.setTimeout(update, 150); };

  document.addEventListener('selectionchange', updateSoon);
  window.addEventListener('pointerdown', (e) => {
    if (isOurs(e.target)) return;
    pointerDown = true;
    box?.close();
    hide();
  }, true);
  for (const type of ['pointerup', 'pointercancel']) {
    window.addEventListener(type, () => { pointerDown = false; updateSoon(); }, true);
  }
  const move = () => {
    box?.move();
    if (bubble && current) placeNear(bubble, current.range);
  };
  window.addEventListener('scroll', move, { capture: true, passive: true });
  window.addEventListener('resize', move);
}

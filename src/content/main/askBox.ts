import { provider } from '../../providers';
import type { PageSelection } from '../page';
import { createLogoIcon, createUpIcon, drawHighlight, keepFocus, mount, placeNear, setKeyHandler } from '../ui';
import { closeAnswer, openAnswer } from './answerBubble';

export type AskBox = { move: () => void; close: () => void };

export function openAskBox(selected: PageSelection, onClose: () => void): AskBox {
  closeAnswer();
  const layer = mount('box');
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-label', `Ask Side Window (${provider.name})`);

  const input = document.createElement('textarea');
  input.rows = 1;
  input.setAttribute('aria-label', 'Your doubt');
  input.placeholder = `Ask ${provider.name}…`;

  const button = document.createElement('button');
  button.className = 'send';
  button.type = 'button';
  button.setAttribute('aria-label', 'Ask');
  button.title = 'Ask (Enter)';
  button.append(createUpIcon());

  layer.append(createLogoIcon(), input, button);
  drawHighlight(selected.range);

  const move = () => { placeNear(layer, selected.range); };
  const resized = new ResizeObserver(move);
  resized.observe(layer);
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    drawHighlight(null);
    resized.disconnect();
    setKeyHandler(null);
    layer.remove();
    onClose();
  };

  const submit = () => {
    const question = input.value.trim() || 'Explain this simply.';
    close();
    openAnswer(selected, question);
  };

  setKeyHandler((event) => {
    if (event.isComposing) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    else if (event.key === 'Enter' && !event.shiftKey && event.composedPath()[0] !== button) {
      event.preventDefault();
      submit();
    }
  });
  button.addEventListener('click', () => submit());
  move();
  keepFocus(input);
  input.focus({ preventScroll: true });
  return { move, close };
}

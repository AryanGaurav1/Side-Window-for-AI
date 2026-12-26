import { provider } from '../../providers';
import { drawNodes } from '../../shared/answer';
import { FIRST_LIMITS, LATER_LIMITS } from '../../shared/config';
import type { Doubt, Mark, Progress, Question } from '../../shared/types';
import { type PageSelection, readChat } from '../page';
import {
  createBinIcon, createCloseIcon, createLogoIcon, createUpIcon,
  drawHighlight, keepFocus, makeDraggable, mount, placeBeside, setKeyHandler,
} from '../ui';
import { buildPrompt } from './context';
import { addMark, allQuestions, removeMark, saveMark } from './marks';
import { ask, readAgain, showFrame } from './sideFrame';

let bubble: HTMLElement | null = null;
const views = new Map<string, (progress: Progress) => void>();
const latest = new Map<string, Progress>();
const asked = new Set<string>();

const receive = (progress: Progress) => {
  latest.set(progress.id, progress);
  views.get(progress.id)?.(progress);
};

export function closeAnswer(): void {
  if (!bubble) return;
  bubble.remove();
  bubble = null;
  views.clear();
  setKeyHandler(null);
  drawHighlight(null);
}

export function forgetUnfinished(): void {
  closeAnswer();
  asked.clear();
  for (const [id, progress] of latest) {
    if (progress.kind !== 'answer' || !progress.done) latest.delete(id);
  }
}

function makeDoubt(selected: PageSelection, question: Question): Doubt {
  const about = { ...readChat(selected), highlight: selected.highlight, position: selected.position, doubt: question.text };
  return {
    id: question.id,
    first: buildPrompt(about, FIRST_LIMITS),
    later: question.quote ? buildPrompt(about, LATER_LIMITS) : question.text,
  };
}

export function openAnswer(selected: PageSelection, text: string): void {
  const mark = addMark(selected);
  openBubble(mark, selected, text).askNow(text, selected.highlight);
}

export function openMark(mark: Mark, selected: PageSelection): void {
  const { showTurn } = openBubble(mark, selected, mark.questions[0]?.text ?? '');
  mark.questions.forEach((question, i) => showTurn(question, i > 0));
  const missing = mark.questions.map((q) => q.id).filter((id) => !asked.has(id) && latest.get(id)?.kind !== 'answer');
  if (missing.length) void readAgain(allQuestions(), missing, receive);
}

function makeWaitDots(): HTMLDivElement {
  const wait = document.createElement('div');
  wait.className = 'wait';
  wait.setAttribute('role', 'status');
  wait.setAttribute('aria-label', 'Waiting for the answer');
  wait.append(document.createElement('i'), document.createElement('i'), document.createElement('i'));
  return wait;
}

function makeIconButton(cls: string, label: string, title: string, icon: SVGSVGElement): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.className = cls;
  btn.type = 'button';
  btn.setAttribute('aria-label', label);
  btn.title = title;
  btn.append(icon);
  return btn;
}

function openBubble(mark: Mark, selected: PageSelection, title: string) {
  closeAnswer();
  const el = mount('answer');
  bubble = el;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', `Side Window for ${provider.name}: answer to your doubt`);

  const bar = document.createElement('div');
  bar.className = 'bar';
  const titleEl = document.createElement('span');
  titleEl.className = 'title';
  titleEl.textContent = title;
  const removeBtn = makeIconButton('remove', 'Remove this mark', 'Remove this mark', createBinIcon());
  const closeBtn = makeIconButton('close', 'Close', 'Close (Esc)', createCloseIcon());
  bar.append(createLogoIcon(), titleEl, removeBtn, closeBtn);

  const body = document.createElement('div');
  body.className = 'body';
  body.tabIndex = 0;
  body.setAttribute('aria-live', 'polite');

  const follow = document.createElement('div');
  follow.className = 'follow';
  const input = document.createElement('textarea');
  input.rows = 1;
  input.setAttribute('aria-label', 'Ask a follow-up');
  input.placeholder = 'Ask a follow-up';
  const sendBtn = makeIconButton('send', 'Ask', 'Ask (Enter)', createUpIcon());
  follow.append(input, sendBtn);

  el.append(bar, body, follow);

  const showTurn = (question: Question, withHeading: boolean) => {
    if (withHeading) {
      const heading = document.createElement('div');
      heading.className = 'question';
      heading.textContent = question.text;
      body.append(heading);
    }
    const turn = document.createElement('div');
    turn.className = 'turn';
    turn.append(makeWaitDots());
    body.append(turn);
    const show = (progress: Progress) => {
      if (progress.kind === 'answer') {
        turn.replaceChildren(drawNodes(progress.nodes));
        turn.classList.toggle('writing', !progress.done);
        return;
      }
      const note = document.createElement('p');
      note.className = 'problem';
      note.textContent = progress.text;
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'link';
      open.textContent = `Show ${provider.name}`;
      open.addEventListener('click', () => showFrame(true));
      turn.replaceChildren(note, open);
    };
    views.set(question.id, show);
    const known = latest.get(question.id);
    if (known && (known.kind === 'answer' || asked.has(question.id))) show(known);
  };

  const askNow = (text: string, highlight?: string) => {
    const quote = highlight?.replace(/\s+/g, '').slice(0, 40);
    const question: Question = { id: crypto.randomUUID(), text, at: Date.now(), ...(quote ? { quote } : {}) };
    mark.questions.push(question);
    saveMark(mark);
    asked.add(question.id);
    showTurn(question, !quote);
    if (!quote) requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
    ask(makeDoubt(selected, question), receive).catch((error) => {
      console.error(`[Side Window for ${provider.name}]`, error);
      receive({ kind: 'problem', id: question.id, text: 'The extension was updated. Reload this page and ask again.' });
    });
  };

  const followUp = () => {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    askNow(text);
  };
  sendBtn.addEventListener('click', followUp);
  closeBtn.addEventListener('click', closeAnswer);
  removeBtn.addEventListener('click', () => { closeAnswer(); removeMark(mark); });
  setKeyHandler((event) => {
    if (event.isComposing) return;
    if (event.key === 'Escape') { event.preventDefault(); closeAnswer(); }
    else if (event.key === 'Enter' && !event.shiftKey && event.composedPath()[0] === input) {
      event.preventDefault();
      followUp();
    }
  });
  makeDraggable(el, bar);
  placeBeside(el, selected.range);
  drawHighlight(selected.range);
  keepFocus(input);
  input.focus({ preventScroll: true });
  return { showTurn, askNow };
}

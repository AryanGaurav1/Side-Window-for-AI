// Unified DOM adapter for ChatGPT, Claude, and Gemini. Selectors come from the auto-detected provider config.
import { provider, type ProviderConfig } from '../providers';
import { type AnswerNode, plainText, readNodes, SKIP } from '../shared/answer';
import { DOUBT_LABEL } from '../shared/config';
import type { Message, Question } from '../shared/types';

export type PageSelection = {
  range: Range;
  highlight: string;
  answer: string;
  answerElement: HTMLElement;
  position: number;
};

const elementOf = (node: Node) => (node instanceof Element ? node : node.parentElement);
const textOf = (el: HTMLElement) => el.innerText ?? el.textContent ?? '';
const EDITABLE = 'textarea, input, [contenteditable="true"], [role="textbox"], rich-textarea';
const FOLD_LABEL = /^(show (more|less|thinking)|read (more|less))$/i;
const OUTSIDE = `${EDITABLE}, form, nav, aside, header, footer`;
const squash = (s: string) => s.replace(/\s+/g, '');

const queryAll = (list: string[]): HTMLElement[] => {
  const joined = list.join(',');
  return joined ? [...document.querySelectorAll<HTMLElement>(joined)] : [];
};

function dedupeNested(els: HTMLElement[]): HTMLElement[] {
  return els.filter((el) => !els.some((other) => other !== el && other.contains(el)));
}

const queryFirst = (list: string[]): HTMLElement[] => {
  for (const sel of list) {
    const matches = [...document.querySelectorAll<HTMLElement>(sel)];
    if (matches.length) return dedupeNested(matches);
  }
  return [];
};

const findMain = (active: ProviderConfig, from?: Element): Element | null => {
  const joined = active.selectors.mainContainer.join(',');
  return from ? from.closest(joined) : document.querySelector(joined);
};

const isVisible = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 5 && r.height > 5 && getComputedStyle(el).visibility !== 'hidden';
};

const firstVisible = (list: string[]) =>
  list.flatMap((s) => [...document.querySelectorAll<HTMLElement>(s)]).find(isVisible) ?? null;

function answerAround(node: Node, active: ProviderConfig = provider): HTMLElement | null {
  const el = elementOf(node);
  if (!el || el.closest(EDITABLE)) return null;
  const assistant = active.selectors.assistantMessage.join(',');
  const user = active.selectors.userMessage.join(',');
  if (document.querySelector(`${assistant},${user}`)) return el.closest<HTMLElement>(assistant);

  const main = findMain(active, el);
  if (!main || el === main || el.closest('nav, aside, header, footer')) return null;
  let block = el as HTMLElement;
  while (block.parentElement && block.parentElement !== main && !block.parentElement.querySelector(EDITABLE)) {
    block = block.parentElement;
  }
  return block;
}

export function answerBlocks(active: ProviderConfig = provider): Element[] {
  const known = dedupeNested(queryAll(active.selectors.assistantMessage));
  if (known.length) return known;
  return [...document.querySelectorAll(active.selectors.mainContainer.join(','))];
}

export function readSelection(active: ProviderConfig = provider): PageSelection | null {
  const selection = getSelection();
  if (!selection?.rangeCount || selection.isCollapsed) return null;
  return selectionFrom(selection.getRangeAt(0), selection.toString(), active);
}

export function selectionFrom(
  original: Range,
  highlight = original.toString(),
  active: ProviderConfig = provider,
): PageSelection | null {
  const range = original.cloneRange();
  const answer = answerAround(range.startContainer, active);
  if (!answer) return null;
  if (!answer.contains(range.endContainer)) {
    range.setEnd(answer, answer.childNodes.length);
    highlight = range.toString();
  }
  highlight = highlight.trim();
  if (!highlight) return null;

  const before = new Range();
  before.setStart(answer, 0);
  before.setEnd(range.startContainer, range.startOffset);
  const position = before.toString().length / Math.max(1, answer.textContent?.length ?? 1);
  return { range, highlight, answer: textOf(answer).trim(), answerElement: answer, position };
}

export function readChat(
  { answer, answerElement }: PageSelection,
  active: ProviderConfig = provider,
): { messages: Message[]; index: number } {
  const assistant = active.selectors.assistantMessage.join(',');
  const combined = dedupeNested([
    ...queryFirst(active.selectors.assistantMessage),
    ...queryFirst(active.selectors.userMessage),
  ]);
  combined.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  const elements = combined.filter((el) => el === answerElement || textOf(el).trim());
  const index = elements.indexOf(answerElement);
  if (index === -1) return { messages: [{ role: 'assistant', text: answer }], index: 0 };
  const messages = elements.map((el): Message => ({
    role: el.matches(assistant) ? 'assistant' : 'user',
    text: textOf(el).trim(),
  }));
  return { messages, index };
}

export const chatIdOf = (path: string, active: ProviderConfig = provider): string | null => active.chatIdOf(path);
export const isChatPath = (path: string, active: ProviderConfig = provider): boolean => active.isChatPath(path);
export const sideChatPath = (
  currentPath: string,
  sideChatId: string | null,
  active: ProviderConfig = provider,
): string => active.sideChatPath(currentPath, sideChatId);

export function findPromptBox(active: ProviderConfig = provider): HTMLElement | null {
  const visible = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)].filter(isVisible);
  const known = active.selectors.promptBox.flatMap(visible)[0];
  if (known) return known;
  const textbox = visible('[contenteditable="true"][role="textbox"]')[0];
  if (textbox) return textbox;
  const all = visible('[contenteditable="true"], textarea');
  const low = all.filter((el) => el.getBoundingClientRect().bottom > innerHeight / 2);
  const area = (el: Element) => el.getBoundingClientRect().width * el.getBoundingClientRect().height;
  return (low.length ? low : all).sort((a, b) => area(b) - area(a))[0] ?? null;
}

export const isWriting = (active: ProviderConfig = provider): boolean =>
  firstVisible(active.selectors.stopButton) !== null || active.isStreaming();

export function findSendButton(active: ProviderConfig = provider): HTMLElement | null {
  const button = firstVisible(active.selectors.sendButton);
  if (!button) return null;
  const off = button.matches(':disabled, [aria-disabled="true"]')
    || button.matches(active.selectors.stopButton.join(','))
    || (active.isSendAllowed ? !active.isSendAllowed(button) : false);
  return off ? null : button;
}

export function readBox(box: HTMLElement): string {
  return box instanceof HTMLTextAreaElement ? box.value : textOf(box);
}

export const userMessages = (active: ProviderConfig = provider) => dedupeNested(queryAll(active.selectors.userMessage));

const isMainBoundary = (el: Element, active: ProviderConfig) =>
  el.matches(active.selectors.mainContainer.join(',')) || el === document.body;

export function findQuestion(prompt: string, active: ProviderConfig = provider): HTMLElement | null {
  const opening = squash(prompt.trim().split('\n')[0] ?? '').slice(0, 30);
  const known = userMessages(active).at(-1);
  if (known && squash(known.textContent ?? '').includes(opening)) return known;

  const root = findMain(active) ?? document.body;
  let found: HTMLElement | null = null;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const parent = walker.currentNode.parentElement;
    if (parent && squash(walker.currentNode.textContent ?? '').startsWith(opening) && !parent.closest(OUTSIDE)) {
      found = parent;
    }
  }
  const ending = squash(prompt).slice(-20);
  for (let el = found; el && !isMainBoundary(el, active); el = el.parentElement) {
    if (squash(el.textContent ?? '').includes(ending)) return el;
  }
  const turnSel = active.selectors.turn.join(',');
  return (turnSel ? found?.closest<HTMLElement>(turnSel) : null) ?? found;
}

export function findAnswers(questions: Question[], active: ProviderConfig = provider): Map<string, AnswerNode[]> {
  const known = userMessages(active);
  const messages = known.length ? known : questionsByText(questions, active);
  const answers = new Map<string, AnswerNode[]>();
  let next = 0;
  for (const { id, text, quote } of questions) {
    const words = squash(quote ? DOUBT_LABEL + text : text);
    const at = messages.findIndex((el, i) => {
      if (i < next) return false;
      const shown = squash(el.textContent ?? '');
      if (!shown.includes(words.slice(0, 150))) return false;
      return quote ? shown.includes(quote) : shown.length - words.length < 60;
    });
    if (at === -1) continue;
    next = at + 1;
    answers.set(id, answerAfter(messages[at]!, messages[next], active));
  }
  return answers;
}

function questionsByText(questions: Question[], active: ProviderConfig): HTMLElement[] {
  const found = new Set<HTMLElement>();
  const root = findMain(active) ?? document.body;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = squash(walker.currentNode.textContent ?? '');
    const parent = walker.currentNode.parentElement;
    if (!text || !parent || parent.closest(OUTSIDE)) continue;
    if (questions.some((q) => !q.quote && text === squash(q.text))) found.add(parent);
    const doubts = questions.filter((q) =>
      q.quote && text.startsWith(squash(DOUBT_LABEL + (q.text.split('\n')[0] ?? '')).slice(0, 30)));
    if (!doubts.length) continue;
    let el: HTMLElement | null = parent;
    const whole = (e: HTMLElement) => doubts.some((q) => squash(e.textContent ?? '').includes(q.quote!));
    while (el && !isMainBoundary(el, active) && !whole(el)) el = el.parentElement;
    found.add(el && !isMainBoundary(el, active) ? el : parent);
  }
  return [...found];
}

export function answerAfter(
  question: HTMLElement,
  until?: HTMLElement,
  active: ProviderConfig = provider,
): AnswerNode[] {
  const following = (list: string[]) => queryAll(list).filter((el) =>
    (question.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)
    && (!until || ((until.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING) && !el.contains(until))));
  const read = (els: Element[]) => {
    const nodes = els
      .filter((el) => !el.matches(`${OUTSIDE}, ${SKIP}`) && !el.querySelector(EDITABLE))
      .filter((el) => !els.some((other) => other !== el && other.contains(el)))
      .flatMap(readNodes);
    const text = plainText(nodes).trim();
    return text && !FOLD_LABEL.test(text) ? nodes : null;
  };
  const readPreferred = (list: string[]) => {
    const allAfter = following(list);
    for (const sel of list) {
      const matched = allAfter.filter((el) => el.matches(sel));
      if (!matched.length) continue;
      const nodes = read(matched);
      if (nodes) return nodes;
    }
    return null;
  };
  const known = readPreferred(active.selectors.assistantMessage) ?? read(following(active.selectors.turn));
  if (known) return known;
  for (let el: Element | null = question; el && !isMainBoundary(el, active); el = el.parentElement) {
    const after: Element[] = [];
    for (let next = el.nextElementSibling; next && !(until && next.contains(until)); next = next.nextElementSibling) {
      after.push(next);
    }
    const nodes = read(after);
    if (nodes) return nodes;
  }
  return [];
}

export const describePage = (active: ProviderConfig = provider) =>
  `${userMessages(active).length} questions, ${queryAll(active.selectors.assistantMessage).length} answers, ${queryAll(active.selectors.turn).length} turns`;

export function isDark(): boolean {
  for (const el of [document.documentElement, document.body]) {
    if (!el) continue;
    const theme = el.getAttribute('data-theme') ?? el.getAttribute('data-mode');
    if (theme === 'dark') return true;
    if (theme === 'light') return false;
    if (el.classList.contains('dark-theme') || el.classList.contains('dark')) return true;
  }
  for (const el of [document.body, document.documentElement]) {
    if (!el) continue;
    const [r = 0, g = 0, b = 0, alpha = 1] = (getComputedStyle(el).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
    if (alpha > 0) return (r * 299 + g * 587 + b * 114) / 1000 < 128;
  }
  return matchMedia('(prefers-color-scheme: dark)').matches;
}

import { provider } from '../../providers';
import { onTabEvent, request } from '../../shared/messages';
import type { Doubt, Progress, Question } from '../../shared/types';
import { chatIdOf, sideChatPath } from '../page';
import { createCloseIcon, mount } from '../ui';
import { forgetUnfinished } from './answerBubble';
import { nameChat, showMarks } from './marks';

let mainChatId: string | null = null;
let sideChatId: string | null = null;
let layer: HTMLElement | null = null;
let ready = false;
let setup: Promise<unknown> = Promise.resolve();
const listeners = new Map<string, (progress: Progress) => void>();

export function startSideChat(): void {
  onTabEvent((message) => {
    if (message.event === 'sideReady') ready = true;
    if (message.event === 'progress') listeners.get(message.progress.id)?.(message.progress);
    if (message.event === 'sideChat' && layer && message.id !== mainChatId) {
      sideChatId = message.id;
      saveLink();
    }
  });
  enterChat(chatIdOf(location.pathname));
  let path = location.pathname;
  setInterval(() => {
    if (location.pathname === path) return;
    path = location.pathname;
    const id = chatIdOf(path);
    if (id === mainChatId) return;
    if (!mainChatId && id && layer) { mainChatId = id; saveLink(); nameChat(id); }
    else enterChat(id);
  }, 500);
}

const saveLink = () => {
  if (mainChatId && sideChatId) {
    void request('saveLink', { provider: provider.id, mainChatId, sideChatId }).catch(console.error);
  }
};

function enterChat(id: string | null): void {
  forgetUnfinished();
  listeners.clear();
  layer?.remove();
  layer = null;
  mainChatId = id;
  sideChatId = null;
  showMarks(id);
  setup = (async () => {
    await request('reset', {});
    const link = id ? await request('getLink', { provider: provider.id, mainChatId: id }) : null;
    if (mainChatId === id) sideChatId ??= link;
  })().catch((error) => console.error(`[Side Window for ${provider.name}]`, error));
}

export async function prepare(): Promise<void> {
  const chat = mainChatId;
  await setup;
  if (layer || chat !== mainChatId) return;
  ready = false;
  const el = mount('frame');
  layer = el;

  const bar = document.createElement('div');
  bar.className = 'bar';
  const title = document.createElement('span');
  title.className = 'title';
  title.textContent = provider.name;
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', `Hide ${provider.name}`);
  closeBtn.append(createCloseIcon());
  closeBtn.addEventListener('click', () => showFrame(false));
  bar.append(title, closeBtn);

  const frame = document.createElement('iframe');
  frame.name = provider.frameName;
  frame.title = `${provider.name} side chat`;
  frame.src = new URL(sideChatPath(location.pathname, sideChatId), location.origin).href;

  el.append(bar, frame);
  showFrame(false);
}

export function showFrame(show: boolean): void {
  layer?.classList.toggle('shown', show);
  const frame = layer?.querySelector('iframe');
  if (frame) frame.inert = !show;
  layer?.toggleAttribute('inert', !show);
}

export async function ask(doubt: Doubt, onProgress: (progress: Progress) => void): Promise<void> {
  listeners.set(doubt.id, onProgress);
  await prepare();
  await request('ask', doubt);
  setTimeout(() => {
    if (!ready && listeners.has(doubt.id)) {
      onProgress({ kind: 'problem', id: doubt.id, text: `${provider.name} is not loading. Check your connection or reload the page.` });
    }
  }, 25_000);
}

export async function readAgain(
  questions: Question[],
  wanted: string[],
  onProgress: (progress: Progress) => void,
): Promise<void> {
  const fail = (text: string) => wanted.forEach((id) => onProgress({ kind: 'problem', id, text }));
  try {
    wanted.forEach((id) => listeners.set(id, onProgress));
    await prepare();
    if (!sideChatId) return fail(`This answer could not be found in ${provider.name} any more.`);
    const chat = mainChatId;
    for (let waited = 0; !ready; waited += 100) {
      if (chat !== mainChatId) return;
      if (waited > 25_000) return fail(`${provider.name} is not loading. Check your connection or reload the page.`);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    await request('read', { questions, wanted });
  } catch (error) {
    console.error(`[Side Window for ${provider.name}]`, error);
    fail('The extension was updated. Reload this page and try again.');
  }
}

import type { Doubt, Mark, ProviderId } from '../shared/types';

// Runs storage mutations serially so concurrent writes cannot clobber each other.
let last: Promise<unknown> = Promise.resolve();
function inOrder<T>(job: () => Promise<T>): Promise<T> {
  const next = last.then(job, job);
  last = next.catch(() => {});
  return next;
}

const queueKey = (tabId: number) => `queue:${tabId}`;
async function readQueue(tabId: number): Promise<Doubt[]> {
  const key = queueKey(tabId);
  return ((await chrome.storage.session.get(key))[key] as Doubt[] | undefined) ?? [];
}
const writeQueue = (tabId: number, queue: Doubt[]) => chrome.storage.session.set({ [queueKey(tabId)]: queue });

export const addDoubt = (tabId: number, doubt: Doubt) =>
  inOrder(async () => writeQueue(tabId, [...(await readQueue(tabId)), doubt]));
export const firstDoubt = (tabId: number) => inOrder(async () => (await readQueue(tabId))[0] ?? null);
export const dropDoubt = (tabId: number) => inOrder(async () => writeQueue(tabId, (await readQueue(tabId)).slice(1)));
export const clearDoubts = (tabId: number) => inOrder(() => chrome.storage.session.remove(queueKey(tabId)));

// Namespace side-chat links and saved marks by provider so ChatGPT, Claude, and Gemini never collide.
const linkKey = (provider: ProviderId, mainChatId: string) => `${provider}:${mainChatId}`;
async function readLinks(): Promise<Record<string, string>> {
  return ((await chrome.storage.local.get('sideChats')).sideChats as Record<string, string> | undefined) ?? {};
}
export const getLink = (provider: ProviderId, mainChatId: string) =>
  inOrder(async () => (await readLinks())[linkKey(provider, mainChatId)] ?? null);
export const saveLink = (provider: ProviderId, mainChatId: string, sideChatId: string) =>
  inOrder(async () => chrome.storage.local.set({
    sideChats: { ...(await readLinks()), [linkKey(provider, mainChatId)]: sideChatId },
  }));

const marksKey = (provider: ProviderId, mainChatId: string) => `marks:${provider}:${mainChatId}`;
async function readMarks(provider: ProviderId, mainChatId: string): Promise<Mark[]> {
  const key = marksKey(provider, mainChatId);
  return ((await chrome.storage.local.get(key))[key] as Mark[] | undefined) ?? [];
}
export const getMarks = (provider: ProviderId, mainChatId: string) => inOrder(() => readMarks(provider, mainChatId));
export const saveMark = (provider: ProviderId, mainChatId: string, mark: Mark) => inOrder(async () => {
  const others = (await readMarks(provider, mainChatId)).filter((m) => m.id !== mark.id);
  await chrome.storage.local.set({ [marksKey(provider, mainChatId)]: [...others, mark] });
});
export const dropMark = (provider: ProviderId, mainChatId: string, id: string) => inOrder(async () => {
  const others = (await readMarks(provider, mainChatId)).filter((m) => m.id !== id);
  if (others.length) await chrome.storage.local.set({ [marksKey(provider, mainChatId)]: others });
  else await chrome.storage.local.remove(marksKey(provider, mainChatId));
});

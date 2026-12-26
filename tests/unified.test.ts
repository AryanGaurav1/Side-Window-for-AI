import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  chatgptProvider, claudeProvider, detectProviderByHost, detectProviderFromUrl, geminiProvider,
} from '../src/providers/registry';
import { plainText, drawNodes, readNodes } from '../src/shared/answer';
import { answerAfter, chatIdOf, findAnswers, findQuestion, findSendButton, isWriting, readChat, readSelection, sideChatPath } from '../src/content/page';
import { dropMark, getLink, getMarks, saveLink, saveMark } from '../src/worker/storage';

const select = (start: string, end = start) => {
  const a = document.querySelector(start)!.firstChild!;
  const z = document.querySelector(end)!.firstChild!;
  getSelection()!.setBaseAndExtent(a, 0, z, z.textContent!.length);
};

describe('Auto-detection', () => {
  it('detects ChatGPT, Claude, and Gemini automatically from hostname or URL', () => {
    expect(detectProviderByHost('chatgpt.com')?.id).toBe('chatgpt');
    expect(detectProviderByHost('claude.ai')?.id).toBe('claude');
    expect(detectProviderByHost('gemini.google.com')?.id).toBe('gemini');
    expect(detectProviderByHost('CLAUDE.AI')?.id).toBe('claude');
    expect(detectProviderByHost('google.com')).toBeNull();
    expect(detectProviderFromUrl('https://gemini.google.com/u/1/app/abc12345')?.id).toBe('gemini');
    expect(detectProviderFromUrl('not-a-url')).toBeNull();
  });
});

describe('ChatGPT adapter', () => {
  const id = '11111111-2222-3333-4444-555555555555';

  beforeEach(() => {
    getSelection()?.removeAllRanges();
    document.body.innerHTML = `<nav><p id="nav">history</p></nav><main>
      <div data-message-author-role="user"><p id="mine">question</p></div>
      <div data-message-author-role="assistant"><p id="ans">ChatGPT explanation</p></div>
      <div id="prompt-textarea" contenteditable="true"><p id="box">draft</p></div></main>`;
  });

  it('handles selection, chat IDs, and temporary chat exclusion', () => {
    select('#ans');
    expect(readSelection(chatgptProvider)).toMatchObject({ highlight: 'ChatGPT explanation' });
    select('#mine');
    expect(readSelection(chatgptProvider)).toBeNull();
    expect(chatIdOf(`/c/${id}`, chatgptProvider)).toBe(id);
    expect(chatIdOf(`/g/g-abc/c/${id}`, chatgptProvider)).toBe(id);
    expect(chatIdOf(`/c/WEB:${id}`, chatgptProvider)).toBeNull();
    expect(sideChatPath('/', id, chatgptProvider)).toBe(`/c/${id}`);
  });

  it('reads answers cleanly and ignores fold buttons', () => {
    const prompt = 'My doubt: why?\n\nIt is about "x"\n\nKeep it short.';
    document.body.innerHTML = `<main>
      <div data-message-author-role="user"><p>My doubt: why?</p><p>It is about "x"</p><p>Keep it short.</p></div>
      <button>Show more</button></main>`;
    const q = findQuestion(prompt, chatgptProvider)!;
    expect(plainText(answerAfter(q, undefined, chatgptProvider)).trim()).toBe('');
  });
});

describe('Claude adapter', () => {
  const id = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';

  it('detects streaming, parses URLs, and reads ordered answers', () => {
    document.body.innerHTML = `<main>
      <div data-testid="user-message"><p>My doubt: why?</p><p>It is about "red light"</p></div>
      <div class="font-claude-response" data-is-streaming="true"><p>Because of wavelength.</p></div>
      <div data-testid="user-message"><p>more detail</p></div>
      <div class="font-claude-response"><p>Short waves scatter more.</p></div></main>`;
    expect(isWriting(claudeProvider)).toBe(true);
    expect(chatIdOf(`/chat/${id}`, claudeProvider)).toBe(id);
    expect(sideChatPath(`/chat/${id}`, null, claudeProvider)).toBe('/new');
    const found = findAnswers([
      { id: '1', text: 'why?', at: 1, quote: 'redlight' },
      { id: '2', text: 'more detail', at: 2 },
    ], claudeProvider);
    expect(plainText(found.get('1')!).trim()).toBe('Because of wavelength.');
    expect(plainText(found.get('2')!).trim()).toBe('Short waves scatter more.');
  });
});

describe('Gemini adapter', () => {
  const id = 'a1b2c3d4e5f67890';

  it('preserves /u/N/ prefix, skips thoughts, and guards .send-button.stop', () => {
    document.body.innerHTML = `<chat-window>
      <user-query><span class="cdk-visually-hidden">You said</span><p>My doubt: why?</p></user-query>
      <model-response>
        <model-thoughts><p>secret reasoning</p></model-thoughts>
        <message-content><div class="markdown"><p id="gem">Rayleigh scattering.</p></div></message-content>
      </model-response>
      <button class="send-button stop" aria-label="Send message">Stop</button>
    </chat-window>`;
    const btn = document.querySelector('button')!;
    btn.getBoundingClientRect = () => ({ width: 32, height: 32, top: 0, left: 0, bottom: 32, right: 32, x: 0, y: 0, toJSON() {} });
    expect(findSendButton(geminiProvider)).toBeNull();
    expect(sideChatPath(`/u/2/app/${id}`, null, geminiProvider)).toBe('/u/2/app');
    expect(sideChatPath(`/u/2/app/${id}`, 'deadbeef12345678', geminiProvider)).toBe('/u/2/app/deadbeef12345678');

    select('#gem');
    const chat = readChat(readSelection(geminiProvider)!, geminiProvider);
    expect(chat.messages[1]!.text).toContain('Rayleigh scattering.');
    expect(chat.messages[1]!.text).not.toContain('secret reasoning');
  });
});

describe('Provider-namespaced storage', () => {
  it('isolates sideChat links and marks per provider even for identical chat IDs', async () => {
    const store: Record<string, unknown> = {};
    vi.stubGlobal('chrome', {
      storage: {
        local: {
          get: async (key: string) => ({ [key]: store[key] }),
          set: async (items: Record<string, unknown>) => { Object.assign(store, items); },
          remove: async (key: string) => { delete store[key]; },
        },
        session: {
          get: async () => ({}),
          set: async () => {},
          remove: async () => {},
        },
      },
    });

    const sharedId = 'same-chat-id';
    await saveLink('chatgpt', sharedId, 'gpt-side');
    await saveLink('claude', sharedId, 'claude-side');
    await saveLink('gemini', sharedId, 'gemini-side');

    expect(await getLink('chatgpt', sharedId)).toBe('gpt-side');
    expect(await getLink('claude', sharedId)).toBe('claude-side');
    expect(await getLink('gemini', sharedId)).toBe('gemini-side');

    const mark = { id: 'm1', quote: 'abc', before: '', after: '', questions: [] };
    await saveMark('claude', sharedId, mark);
    expect(await getMarks('chatgpt', sharedId)).toEqual([]);
    expect(await getMarks('claude', sharedId)).toHaveLength(1);
    await dropMark('claude', sharedId, 'm1');
    expect(await getMarks('claude', sharedId)).toEqual([]);
  });
});

describe('Answer sanitization', () => {
  it('drops scripts, unsafe links, and cdk-visually-hidden text', () => {
    const from = document.createElement('div');
    from.innerHTML = '<span class="cdk-visually-hidden">Gemini said</span><script>x()</script><p>Safe <a href="javascript:x">bad</a> <a href="https://example.com">good</a></p>';
    const to = document.createElement('div');
    to.append(drawNodes(readNodes(from)));
    expect(to.innerHTML).toBe('<p>Safe <a>bad</a> <a href="https://example.com/" target="_blank" rel="noopener noreferrer">good</a></p>');
  });
});

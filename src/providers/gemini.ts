import selectors from '../../selectors/gemini.json';
import type { ProviderConfig } from './types';

const accountPrefix = (path: string): string => path.match(/^(\/u\/\d+)/)?.[1] ?? '';

export const geminiProvider: ProviderConfig = {
  id: 'gemini',
  name: 'Gemini',
  hostname: 'gemini.google.com',
  frameName: 'gemini-side-window',
  highlightAsking: 'side-window-gemini-asking',
  highlightMarks: 'side-window-gemini-marks',
  accent: '#4f7cf7',
  accentDark: '#6b93ff',
  highlightBar: '#fde047',
  bubbleGradient: 'linear-gradient(180deg, #5b82f8, #4f46e5)',
  bubbleBorder: '#3730a3',
  bubbleShadow: '0 4px 14px #4f46e573',
  chunkSize: 1800,
  selectors,
  chatIdOf(path: string): string | null {
    return path.match(/(?:^|\/u\/\d+)\/app\/([0-9a-z_-]{8,})(?:\/|$)/i)?.[1] ?? null;
  },
  isChatPath(path: string): boolean {
    return this.chatIdOf(path) !== null;
  },
  sideChatPath(currentPath: string, sideChatId: string | null): string {
    const prefix = accountPrefix(currentPath);
    return sideChatId ? `${prefix}/app/${sideChatId}` : `${prefix}/app`;
  },
  isStreaming(): boolean {
    return false;
  },
  afterInsert(box: HTMLElement): void {
    box.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste' }));
  },
  isSendAllowed(button: HTMLElement): boolean {
    return !button.classList.contains('stop');
  },
};

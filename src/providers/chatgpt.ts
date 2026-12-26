import selectors from '../../selectors/chatgpt.json';
import type { ProviderConfig } from './types';

export const chatgptProvider: ProviderConfig = {
  id: 'chatgpt',
  name: 'ChatGPT',
  hostname: 'chatgpt.com',
  frameName: 'chatgpt-side-window',
  highlightAsking: 'side-window-chatgpt-asking',
  highlightMarks: 'side-window-chatgpt-marks',
  accent: '#4f46e5',
  accentDark: '#5b52ea',
  highlightBar: '#fde047',
  bubbleGradient: 'linear-gradient(180deg, #5b52ea, #4338ca)',
  bubbleBorder: '#312e81',
  bubbleShadow: '0 4px 14px #4338ca73',
  chunkSize: 2000,
  selectors,
  chatIdOf(path: string): string | null {
    return path.match(/\/c\/([0-9a-f]{8}-[0-9a-f-]{20,})/i)?.[1] ?? null;
  },
  isChatPath(path: string): boolean {
    return path.includes('/c/');
  },
  sideChatPath(_currentPath: string, sideChatId: string | null): string {
    return sideChatId ? `/c/${sideChatId}` : '/';
  },
  isStreaming(): boolean {
    return false;
  },
};

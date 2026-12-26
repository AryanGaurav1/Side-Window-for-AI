import selectors from '../../selectors/claude.json';
import type { ProviderConfig } from './types';

export const claudeProvider: ProviderConfig = {
  id: 'claude',
  name: 'Claude',
  hostname: 'claude.ai',
  frameName: 'claude-side-window',
  highlightAsking: 'side-window-claude-asking',
  highlightMarks: 'side-window-claude-marks',
  accent: '#c96442',
  accentDark: '#d97757',
  highlightBar: '#fde68a',
  bubbleGradient: 'linear-gradient(180deg, #d97757, #b85032)',
  bubbleBorder: '#8c3a22',
  bubbleShadow: '0 4px 14px #b8503273',
  chunkSize: 1500,
  selectors,
  chatIdOf(path: string): string | null {
    return path.match(/\/chat\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i)?.[1] ?? null;
  },
  isChatPath(path: string): boolean {
    return this.chatIdOf(path) !== null;
  },
  sideChatPath(_currentPath: string, sideChatId: string | null): string {
    return sideChatId ? `/chat/${sideChatId}` : '/new';
  },
  isStreaming(): boolean {
    return selectors.streaming.some((sel) => document.querySelector(sel) !== null);
  },
};

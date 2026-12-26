import type { ProviderId, Selectors } from '../shared/types';

export type ProviderConfig = {
  id: ProviderId;
  name: string;
  hostname: string;
  frameName: string;
  highlightAsking: string;
  highlightMarks: string;
  accent: string;
  accentDark: string;
  highlightBar: string;
  bubbleGradient: string;
  bubbleBorder: string;
  bubbleShadow: string;
  chunkSize: number;
  selectors: Selectors;
  chatIdOf(path: string): string | null;
  isChatPath(path: string): boolean;
  sideChatPath(currentPath: string, sideChatId: string | null): string;
  isStreaming(): boolean;
  afterInsert?(box: HTMLElement): void;
  isSendAllowed?(button: HTMLElement): boolean;
};

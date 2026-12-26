import { chatgptProvider } from './chatgpt';
import { claudeProvider } from './claude';
import { geminiProvider } from './gemini';
import type { ProviderConfig } from './types';

export const ALL_PROVIDERS: ProviderConfig[] = [chatgptProvider, claudeProvider, geminiProvider];

export function detectProviderByHost(hostname: string): ProviderConfig | null {
  const host = hostname.toLowerCase();
  return ALL_PROVIDERS.find((p) => p.hostname === host) ?? null;
}

export function detectProviderFromUrl(url: string): ProviderConfig | null {
  try {
    return detectProviderByHost(new URL(url).hostname);
  } catch {
    return null;
  }
}

export { chatgptProvider, claudeProvider, geminiProvider };
export type { ProviderConfig };

import { chatgptProvider, detectProviderByHost, type ProviderConfig } from './registry';

/** Automatically detects ChatGPT, Claude, or Gemini from the current page hostname. */
export const detectedProvider: ProviderConfig | null =
  typeof location !== 'undefined' ? detectProviderByHost(location.hostname) : null;

/** Active provider configuration (defaults to ChatGPT in non-browser test environments). */
export const provider: ProviderConfig = detectedProvider ?? chatgptProvider;

export { detectProviderByHost, detectProviderFromUrl, ALL_PROVIDERS } from './registry';
export type { ProviderConfig };

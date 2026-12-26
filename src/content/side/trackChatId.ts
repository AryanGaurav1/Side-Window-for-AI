import { request } from '../../shared/messages';
import { chatIdOf } from '../page';

export function trackChatId(): void {
  let last: string | null = null;
  setInterval(() => {
    const id = chatIdOf(location.pathname);
    if (!id || id === last) return;
    last = id;
    request('sideChat', { id }).catch(() => { last = null; });
  }, 400);
}

import { detectedProvider } from '../providers';
import { onTabEvent, request } from '../shared/messages';
import { startAskButton } from './main/askButton';
import { startMarks } from './main/marks';
import { startSideChat } from './main/sideFrame';
import { askWaiting } from './side/fillPrompt';
import { readAnswers } from './side/readAnswers';
import { stayQuiet } from './side/stayQuiet';
import { trackChatId } from './side/trackChatId';
import { guardKeyboard, watchForUpdate } from './ui';

const active = detectedProvider;
if (active) {
  const report = (error: unknown) => console.error(`[Side Window for ${active.name}]`, error);

  if (window === window.top) {
    guardKeyboard(); // must run before the host page attaches its own key listeners
    startAskButton();
    startMarks();
    startSideChat();
    watchForUpdate();
  } else if (window.name === active.frameName) {
    stayQuiet();
    onTabEvent((message) => {
      if (message.event === 'doubt') askWaiting().catch(report);
      if (message.event === 'read') readAnswers(message.questions, message.wanted).catch(report);
    });
    request('sideReady', {}).catch(report);
    trackChatId();
    askWaiting().catch(report);
  }
}

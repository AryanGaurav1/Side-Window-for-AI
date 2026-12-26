import type { AnswerNode } from './answer';

export type ProviderId = 'chatgpt' | 'claude' | 'gemini';
export type Message = { role: 'user' | 'assistant'; text: string };
export type Doubt = { id: string; first: string; later: string };

export type Question = {
  id: string;
  text: string;
  at: number;
  quote?: string;
};

export type Mark = { id: string; quote: string; before: string; after: string; questions: Question[] };

export type Selectors = {
  version: number;
  promptBox: string[];
  sendButton: string[];
  stopButton: string[];
  streaming: string[];
  turn: string[];
  assistantMessage: string[];
  userMessage: string[];
  mainContainer: string[];
};

export type Progress =
  | { kind: 'answer'; id: string; nodes: AnswerNode[]; done: boolean }
  | { kind: 'problem'; id: string; text: string };

export type Requests = {
  reset: { args: object; result: null };
  ask: { args: Doubt; result: null };
  getLink: { args: { provider: ProviderId; mainChatId: string }; result: string | null };
  saveLink: { args: { provider: ProviderId; mainChatId: string; sideChatId: string }; result: null };
  getMarks: { args: { provider: ProviderId; mainChatId: string }; result: Mark[] };
  saveMark: { args: { provider: ProviderId; mainChatId: string; mark: Mark }; result: null };
  dropMark: { args: { provider: ProviderId; mainChatId: string; id: string }; result: null };
  read: { args: { questions: Question[]; wanted: string[] }; result: null };
  sideReady: { args: object; result: null };
  sideChat: { args: { id: string }; result: null };
  nextDoubt: { args: object; result: Doubt | null };
  doubtDone: { args: object; result: null };
  progress: { args: Progress; result: null };
};

export type TabEvent =
  | { event: 'doubt' }
  | { event: 'read'; questions: Question[]; wanted: string[] }
  | { event: 'sideReady' }
  | { event: 'sideChat'; id: string }
  | { event: 'progress'; progress: Progress };

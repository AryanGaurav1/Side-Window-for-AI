(function() {
  "use strict";
  const version$2 = 1;
  const promptBox$2 = ["#prompt-textarea"];
  const sendButton$2 = ['[data-testid="send-button"]', "#composer-submit-button"];
  const stopButton$2 = ['[data-testid="stop-button"]', 'button[aria-label^="Stop" i]'];
  const streaming$2 = [];
  const turn$2 = ['[data-testid^="conversation-turn"]', "[data-turn]", "article"];
  const assistantMessage$2 = ['[data-message-author-role="assistant"]'];
  const userMessage$2 = ['[data-message-author-role="user"]'];
  const mainContainer$2 = ["main", '[role="main"]'];
  const selectors$2 = {
    version: version$2,
    promptBox: promptBox$2,
    sendButton: sendButton$2,
    stopButton: stopButton$2,
    streaming: streaming$2,
    turn: turn$2,
    assistantMessage: assistantMessage$2,
    userMessage: userMessage$2,
    mainContainer: mainContainer$2
  };
  const chatgptProvider = {
    id: "chatgpt",
    name: "ChatGPT",
    hostname: "chatgpt.com",
    frameName: "chatgpt-side-window",
    highlightAsking: "side-window-chatgpt-asking",
    highlightMarks: "side-window-chatgpt-marks",
    accent: "#4f46e5",
    accentDark: "#5b52ea",
    highlightBar: "#fde047",
    bubbleGradient: "linear-gradient(180deg, #5b52ea, #4338ca)",
    bubbleBorder: "#312e81",
    bubbleShadow: "0 4px 14px #4338ca73",
    chunkSize: 2e3,
    selectors: selectors$2,
    chatIdOf(path) {
      return path.match(/\/c\/([0-9a-f]{8}-[0-9a-f-]{20,})/i)?.[1] ?? null;
    },
    isChatPath(path) {
      return path.includes("/c/");
    },
    sideChatPath(_currentPath, sideChatId) {
      return sideChatId ? `/c/${sideChatId}` : "/";
    },
    isStreaming() {
      return false;
    }
  };
  const version$1 = 1;
  const promptBox$1 = ['div[data-testid="chat-input"][contenteditable="true"]', 'div.ProseMirror[contenteditable="true"]', 'fieldset [contenteditable="true"]', '[contenteditable="true"][role="textbox"]'];
  const sendButton$1 = ['button[data-testid="send-button"]', 'button[aria-label="Send message" i]', 'button[aria-label^="Send" i]'];
  const stopButton$1 = ['button[data-testid="stop-button"]', 'button[aria-label="Stop response" i]', 'button[aria-label^="Stop" i]'];
  const streaming$1 = ['[data-is-streaming="true"]'];
  const turn$1 = ["[data-test-render-count]", "[data-is-streaming]", '[data-testid^="message-"]'];
  const assistantMessage$1 = [".font-claude-response", ".font-claude-message", "[data-is-streaming] .standard-markdown", '[data-testid="assistant-message"]'];
  const userMessage$1 = ['[data-testid="user-message"]'];
  const mainContainer$1 = ["main", '[role="main"]'];
  const selectors$1 = {
    version: version$1,
    promptBox: promptBox$1,
    sendButton: sendButton$1,
    stopButton: stopButton$1,
    streaming: streaming$1,
    turn: turn$1,
    assistantMessage: assistantMessage$1,
    userMessage: userMessage$1,
    mainContainer: mainContainer$1
  };
  const claudeProvider = {
    id: "claude",
    name: "Claude",
    hostname: "claude.ai",
    frameName: "claude-side-window",
    highlightAsking: "side-window-claude-asking",
    highlightMarks: "side-window-claude-marks",
    accent: "#c96442",
    accentDark: "#d97757",
    highlightBar: "#fde68a",
    bubbleGradient: "linear-gradient(180deg, #d97757, #b85032)",
    bubbleBorder: "#8c3a22",
    bubbleShadow: "0 4px 14px #b8503273",
    chunkSize: 1500,
    selectors: selectors$1,
    chatIdOf(path) {
      return path.match(/\/chat\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i)?.[1] ?? null;
    },
    isChatPath(path) {
      return this.chatIdOf(path) !== null;
    },
    sideChatPath(_currentPath, sideChatId) {
      return sideChatId ? `/chat/${sideChatId}` : "/new";
    },
    isStreaming() {
      return selectors$1.streaming.some((sel) => document.querySelector(sel) !== null);
    }
  };
  const version = 1;
  const promptBox = ['rich-textarea .ql-editor[contenteditable="true"]', '.ql-editor[contenteditable="true"]', 'rich-textarea [contenteditable="true"]', '[contenteditable="true"][role="textbox"]'];
  const sendButton = ["button.send-button:not(.stop)", 'button[aria-label*="Send message" i]', 'button[aria-label^="Send" i]', 'button[mattooltip*="Send" i]'];
  const stopButton = ["button.send-button.stop", 'button[aria-label*="Stop response" i]', 'button[aria-label*="Stop generating" i]', 'button[aria-label^="Stop" i]'];
  const streaming = [];
  const turn = [".conversation-container", "chat-history-item"];
  const assistantMessage = ["model-response message-content .markdown", "model-response .markdown", "model-response", "message-content"];
  const userMessage = ["user-query", ".user-query-container", '[data-test-id="user-query"]'];
  const mainContainer = ["main", "chat-window", '[role="main"]'];
  const selectors = {
    version,
    promptBox,
    sendButton,
    stopButton,
    streaming,
    turn,
    assistantMessage,
    userMessage,
    mainContainer
  };
  const accountPrefix = (path) => path.match(/^(\/u\/\d+)/)?.[1] ?? "";
  const geminiProvider = {
    id: "gemini",
    name: "Gemini",
    hostname: "gemini.google.com",
    frameName: "gemini-side-window",
    highlightAsking: "side-window-gemini-asking",
    highlightMarks: "side-window-gemini-marks",
    accent: "#4f7cf7",
    accentDark: "#6b93ff",
    highlightBar: "#fde047",
    bubbleGradient: "linear-gradient(180deg, #5b82f8, #4f46e5)",
    bubbleBorder: "#3730a3",
    bubbleShadow: "0 4px 14px #4f46e573",
    chunkSize: 1800,
    selectors,
    chatIdOf(path) {
      return path.match(/(?:^|\/u\/\d+)\/app\/([0-9a-z_-]{8,})(?:\/|$)/i)?.[1] ?? null;
    },
    isChatPath(path) {
      return this.chatIdOf(path) !== null;
    },
    sideChatPath(currentPath, sideChatId) {
      const prefix = accountPrefix(currentPath);
      return sideChatId ? `${prefix}/app/${sideChatId}` : `${prefix}/app`;
    },
    isStreaming() {
      return false;
    },
    afterInsert(box) {
      box.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertFromPaste" }));
    },
    isSendAllowed(button) {
      return !button.classList.contains("stop");
    }
  };
  const ALL_PROVIDERS = [chatgptProvider, claudeProvider, geminiProvider];
  function detectProviderByHost(hostname) {
    const host = hostname.toLowerCase();
    return ALL_PROVIDERS.find((p) => p.hostname === host) ?? null;
  }
  function detectProviderFromUrl(url) {
    try {
      return detectProviderByHost(new URL(url).hostname);
    } catch {
      return null;
    }
  }
  const dot = document.getElementById("status-dot");
  const text = document.getElementById("status-text");
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const url = tabs[0]?.url ?? "";
    const detected = detectProviderFromUrl(url);
    if (!detected) {
      text.textContent = "Open ChatGPT, Claude, or Gemini to use";
      return;
    }
    dot.style.background = detected.accent;
    text.textContent = `Active on ${detected.name} (auto-detected)`;
    document.querySelector(`.site[data-site="${detected.id}"]`)?.classList.add("active");
  });
})();

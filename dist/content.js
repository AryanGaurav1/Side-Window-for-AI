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
    sideChatPath(_currentPath, sideChatId2) {
      return sideChatId2 ? `/c/${sideChatId2}` : "/";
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
    sideChatPath(_currentPath, sideChatId2) {
      return sideChatId2 ? `/chat/${sideChatId2}` : "/new";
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
    sideChatPath(currentPath, sideChatId2) {
      const prefix = accountPrefix(currentPath);
      return sideChatId2 ? `${prefix}/app/${sideChatId2}` : `${prefix}/app`;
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
    const host2 = hostname.toLowerCase();
    return ALL_PROVIDERS.find((p) => p.hostname === host2) ?? null;
  }
  const detectedProvider = typeof location !== "undefined" ? detectProviderByHost(location.hostname) : null;
  const provider = detectedProvider ?? chatgptProvider;
  async function request(name, args) {
    const reply = await chrome.runtime.sendMessage({ name, args });
    if (!reply.ok) throw new Error(reply.error);
    return reply.result;
  }
  function onTabEvent(handler) {
    chrome.runtime.onMessage.addListener((message) => {
      if (message?.event) handler(message);
    });
  }
  const TEXT_TAGS = /* @__PURE__ */ new Set([
    "p",
    "br",
    "hr",
    "ul",
    "ol",
    "li",
    "strong",
    "b",
    "em",
    "i",
    "del",
    "sup",
    "sub",
    "code",
    "pre",
    "blockquote",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "a"
  ]);
  const MATH_TAGS = /* @__PURE__ */ new Set([
    "math",
    "semantics",
    "mrow",
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext",
    "mspace",
    "msup",
    "msub",
    "msubsup",
    "mfrac",
    "msqrt",
    "mroot",
    "mover",
    "munder",
    "munderover",
    "mtable",
    "mtr",
    "mtd",
    "mstyle",
    "mpadded",
    "mphantom",
    "menclose"
  ]);
  const SKIP = [
    "button",
    '[role="button"]',
    "svg",
    "style",
    "script",
    "noscript",
    "annotation",
    "input",
    "textarea",
    "img",
    "video",
    "audio",
    "iframe",
    ".sr-only",
    ".cdk-visually-hidden",
    '[aria-hidden="true"]'
  ].join(", ");
  const MATH_NS = "http://www.w3.org/1998/Math/MathML";
  function readNodes(parent) {
    const out = [];
    for (const node of parent.childNodes) {
      if (node instanceof Text) {
        if (node.data) out.push(node.data);
        continue;
      }
      if (!(node instanceof Element) || node.matches(SKIP)) continue;
      const tag = node.localName;
      if (tag === "pre") {
        const code = node.querySelector("code") ?? node;
        out.push({ tag, children: [(code.innerText ?? code.textContent ?? "").replace(/\n$/, "")] });
      } else if (TEXT_TAGS.has(tag) || MATH_TAGS.has(tag)) {
        const href = tag === "a" && /^https?:/.test(node.href) ? node.href : void 0;
        out.push({ tag, ...href ? { href } : {}, children: readNodes(node) });
      } else {
        out.push(...readNodes(node));
      }
    }
    return out;
  }
  const plainText = (nodes) => nodes.map((n) => typeof n === "string" ? n : plainText(n.children)).join("");
  function drawNodes(nodes) {
    const fragment = document.createDocumentFragment();
    for (const node of nodes) {
      if (typeof node === "string") {
        fragment.append(node);
        continue;
      }
      const isMath = MATH_TAGS.has(node.tag);
      if (!isMath && !TEXT_TAGS.has(node.tag)) continue;
      const el = isMath ? document.createElementNS(MATH_NS, node.tag) : document.createElement(node.tag);
      if (el instanceof HTMLAnchorElement && node.href && /^https?:/.test(node.href)) {
        el.href = node.href;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
      el.append(drawNodes(node.children));
      fragment.append(el);
    }
    return fragment;
  }
  const DOUBT_LABEL = "My doubt:";
  const FIRST_LIMITS = { max: 4e4, reach: Infinity };
  const LATER_LIMITS = { max: 8e3, reach: 2 };
  const elementOf = (node) => node instanceof Element ? node : node.parentElement;
  const textOf = (el) => el.innerText ?? el.textContent ?? "";
  const EDITABLE = 'textarea, input, [contenteditable="true"], [role="textbox"], rich-textarea';
  const FOLD_LABEL = /^(show (more|less|thinking)|read (more|less))$/i;
  const OUTSIDE = `${EDITABLE}, form, nav, aside, header, footer`;
  const squash$3 = (s) => s.replace(/\s+/g, "");
  const queryAll = (list) => {
    const joined = list.join(",");
    return joined ? [...document.querySelectorAll(joined)] : [];
  };
  function dedupeNested(els) {
    return els.filter((el) => !els.some((other) => other !== el && other.contains(el)));
  }
  const queryFirst = (list) => {
    for (const sel of list) {
      const matches = [...document.querySelectorAll(sel)];
      if (matches.length) return dedupeNested(matches);
    }
    return [];
  };
  const findMain = (active2, from) => {
    const joined = active2.selectors.mainContainer.join(",");
    return from ? from.closest(joined) : document.querySelector(joined);
  };
  const isVisible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 5 && r.height > 5 && getComputedStyle(el).visibility !== "hidden";
  };
  const firstVisible = (list) => list.flatMap((s) => [...document.querySelectorAll(s)]).find(isVisible) ?? null;
  function answerAround(node, active2 = provider) {
    const el = elementOf(node);
    if (!el || el.closest(EDITABLE)) return null;
    const assistant = active2.selectors.assistantMessage.join(",");
    const user = active2.selectors.userMessage.join(",");
    if (document.querySelector(`${assistant},${user}`)) return el.closest(assistant);
    const main = findMain(active2, el);
    if (!main || el === main || el.closest("nav, aside, header, footer")) return null;
    let block = el;
    while (block.parentElement && block.parentElement !== main && !block.parentElement.querySelector(EDITABLE)) {
      block = block.parentElement;
    }
    return block;
  }
  function answerBlocks(active2 = provider) {
    const known = dedupeNested(queryAll(active2.selectors.assistantMessage));
    if (known.length) return known;
    return [...document.querySelectorAll(active2.selectors.mainContainer.join(","))];
  }
  function readSelection(active2 = provider) {
    const selection = getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) return null;
    return selectionFrom(selection.getRangeAt(0), selection.toString(), active2);
  }
  function selectionFrom(original, highlight = original.toString(), active2 = provider) {
    const range = original.cloneRange();
    const answer = answerAround(range.startContainer, active2);
    if (!answer) return null;
    if (!answer.contains(range.endContainer)) {
      range.setEnd(answer, answer.childNodes.length);
      highlight = range.toString();
    }
    highlight = highlight.trim();
    if (!highlight) return null;
    const before = new Range();
    before.setStart(answer, 0);
    before.setEnd(range.startContainer, range.startOffset);
    const position = before.toString().length / Math.max(1, answer.textContent?.length ?? 1);
    return { range, highlight, answer: textOf(answer).trim(), answerElement: answer, position };
  }
  function readChat({ answer, answerElement }, active2 = provider) {
    const assistant = active2.selectors.assistantMessage.join(",");
    const combined = dedupeNested([
      ...queryFirst(active2.selectors.assistantMessage),
      ...queryFirst(active2.selectors.userMessage)
    ]);
    combined.sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const elements = combined.filter((el) => el === answerElement || textOf(el).trim());
    const index = elements.indexOf(answerElement);
    if (index === -1) return { messages: [{ role: "assistant", text: answer }], index: 0 };
    const messages = elements.map((el) => ({
      role: el.matches(assistant) ? "assistant" : "user",
      text: textOf(el).trim()
    }));
    return { messages, index };
  }
  const chatIdOf = (path, active2 = provider) => active2.chatIdOf(path);
  const isChatPath = (path, active2 = provider) => active2.isChatPath(path);
  const sideChatPath = (currentPath, sideChatId2, active2 = provider) => active2.sideChatPath(currentPath, sideChatId2);
  function findPromptBox(active2 = provider) {
    const visible = (selector) => [...document.querySelectorAll(selector)].filter(isVisible);
    const known = active2.selectors.promptBox.flatMap(visible)[0];
    if (known) return known;
    const textbox = visible('[contenteditable="true"][role="textbox"]')[0];
    if (textbox) return textbox;
    const all = visible('[contenteditable="true"], textarea');
    const low = all.filter((el) => el.getBoundingClientRect().bottom > innerHeight / 2);
    const area = (el) => el.getBoundingClientRect().width * el.getBoundingClientRect().height;
    return (low.length ? low : all).sort((a, b) => area(b) - area(a))[0] ?? null;
  }
  const isWriting = (active2 = provider) => firstVisible(active2.selectors.stopButton) !== null || active2.isStreaming();
  function findSendButton(active2 = provider) {
    const button = firstVisible(active2.selectors.sendButton);
    if (!button) return null;
    const off = button.matches(':disabled, [aria-disabled="true"]') || button.matches(active2.selectors.stopButton.join(",")) || (active2.isSendAllowed ? !active2.isSendAllowed(button) : false);
    return off ? null : button;
  }
  function readBox(box) {
    return box instanceof HTMLTextAreaElement ? box.value : textOf(box);
  }
  const userMessages = (active2 = provider) => dedupeNested(queryAll(active2.selectors.userMessage));
  const isMainBoundary = (el, active2) => el.matches(active2.selectors.mainContainer.join(",")) || el === document.body;
  function findQuestion(prompt, active2 = provider) {
    const opening = squash$3(prompt.trim().split("\n")[0] ?? "").slice(0, 30);
    const known = userMessages(active2).at(-1);
    if (known && squash$3(known.textContent ?? "").includes(opening)) return known;
    const root2 = findMain(active2) ?? document.body;
    let found = null;
    const walker = document.createTreeWalker(root2, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (parent && squash$3(walker.currentNode.textContent ?? "").startsWith(opening) && !parent.closest(OUTSIDE)) {
        found = parent;
      }
    }
    const ending = squash$3(prompt).slice(-20);
    for (let el = found; el && !isMainBoundary(el, active2); el = el.parentElement) {
      if (squash$3(el.textContent ?? "").includes(ending)) return el;
    }
    const turnSel = active2.selectors.turn.join(",");
    return (turnSel ? found?.closest(turnSel) : null) ?? found;
  }
  function findAnswers(questions, active2 = provider) {
    const known = userMessages(active2);
    const messages = known.length ? known : questionsByText(questions, active2);
    const answers = /* @__PURE__ */ new Map();
    let next = 0;
    for (const { id, text, quote } of questions) {
      const words = squash$3(quote ? DOUBT_LABEL + text : text);
      const at = messages.findIndex((el, i) => {
        if (i < next) return false;
        const shown = squash$3(el.textContent ?? "");
        if (!shown.includes(words.slice(0, 150))) return false;
        return quote ? shown.includes(quote) : shown.length - words.length < 60;
      });
      if (at === -1) continue;
      next = at + 1;
      answers.set(id, answerAfter(messages[at], messages[next], active2));
    }
    return answers;
  }
  function questionsByText(questions, active2) {
    const found = /* @__PURE__ */ new Set();
    const root2 = findMain(active2) ?? document.body;
    const walker = document.createTreeWalker(root2, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = squash$3(walker.currentNode.textContent ?? "");
      const parent = walker.currentNode.parentElement;
      if (!text || !parent || parent.closest(OUTSIDE)) continue;
      if (questions.some((q) => !q.quote && text === squash$3(q.text))) found.add(parent);
      const doubts = questions.filter((q) => q.quote && text.startsWith(squash$3(DOUBT_LABEL + (q.text.split("\n")[0] ?? "")).slice(0, 30)));
      if (!doubts.length) continue;
      let el = parent;
      const whole = (e) => doubts.some((q) => squash$3(e.textContent ?? "").includes(q.quote));
      while (el && !isMainBoundary(el, active2) && !whole(el)) el = el.parentElement;
      found.add(el && !isMainBoundary(el, active2) ? el : parent);
    }
    return [...found];
  }
  function answerAfter(question, until, active2 = provider) {
    const following = (list) => queryAll(list).filter((el) => question.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING && (!until || until.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING && !el.contains(until)));
    const read = (els) => {
      const nodes = els.filter((el) => !el.matches(`${OUTSIDE}, ${SKIP}`) && !el.querySelector(EDITABLE)).filter((el) => !els.some((other) => other !== el && other.contains(el))).flatMap(readNodes);
      const text = plainText(nodes).trim();
      return text && !FOLD_LABEL.test(text) ? nodes : null;
    };
    const readPreferred = (list) => {
      const allAfter = following(list);
      for (const sel of list) {
        const matched = allAfter.filter((el) => el.matches(sel));
        if (!matched.length) continue;
        const nodes = read(matched);
        if (nodes) return nodes;
      }
      return null;
    };
    const known = readPreferred(active2.selectors.assistantMessage) ?? read(following(active2.selectors.turn));
    if (known) return known;
    for (let el = question; el && !isMainBoundary(el, active2); el = el.parentElement) {
      const after = [];
      for (let next = el.nextElementSibling; next && !(until && next.contains(until)); next = next.nextElementSibling) {
        after.push(next);
      }
      const nodes = read(after);
      if (nodes) return nodes;
    }
    return [];
  }
  const describePage = (active2 = provider) => `${userMessages(active2).length} questions, ${queryAll(active2.selectors.assistantMessage).length} answers, ${queryAll(active2.selectors.turn).length} turns`;
  function isDark() {
    for (const el of [document.documentElement, document.body]) {
      if (!el) continue;
      const theme = el.getAttribute("data-theme") ?? el.getAttribute("data-mode");
      if (theme === "dark") return true;
      if (theme === "light") return false;
      if (el.classList.contains("dark-theme") || el.classList.contains("dark")) return true;
    }
    for (const el of [document.body, document.documentElement]) {
      if (!el) continue;
      const [r = 0, g = 0, b = 0, alpha = 1] = (getComputedStyle(el).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
      if (alpha > 0) return (r * 299 + g * 587 + b * 114) / 1e3 < 128;
    }
    return matchMedia("(prefers-color-scheme: dark)").matches;
  }
  const SVG_NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }
  function createLogoIcon() {
    const svg = svgEl("svg", { class: "logo", viewBox: "0 0 96 96", "aria-hidden": "true" });
    svg.append(
      svgEl("rect", { width: "96", height: "96", rx: "22", fill: provider.accent }),
      svgEl("rect", { x: "12", y: "14", width: "56", height: "14", rx: "7", fill: provider.highlightBar }),
      svgEl("path", { fill: "#fff", d: "M34 38h38a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H54L40 90V78h-6a12 12 0 0 1-12-12V50a12 12 0 0 1 12-12Z" })
    );
    return svg;
  }
  function createSparkIcon() {
    const svg = svgEl("svg", { class: "logo", viewBox: "8 8 80 84", "aria-hidden": "true" });
    svg.append(
      svgEl("rect", { x: "12", y: "14", width: "56", height: "14", rx: "7", fill: provider.highlightBar }),
      svgEl("path", { fill: "#fff", d: "M34 38h38a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H54L40 90V78h-6a12 12 0 0 1-12-12V50a12 12 0 0 1 12-12Z" })
    );
    return svg;
  }
  function strokeIcon(d) {
    const svg = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
    svg.append(svgEl("path", { d }));
    return svg;
  }
  const createBinIcon = () => strokeIcon("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13");
  const createUpIcon = () => strokeIcon("M12 19V5M6 11l6-6 6 6");
  const createCloseIcon = () => strokeIcon("M18 6 6 18M6 6l12 12");
  const CSS_TEXT = `
  :host { all: initial; }
  .layer { position: fixed; z-index: 2147483647; box-sizing: border-box; color: var(--fg);
    font: 14px/1.45 ui-sans-serif, system-ui, "Segoe UI", sans-serif;
    --bg: #fff; --fg: #0d0d0d; --soft: #6b6b6b; --hover: #0000000f; --edge: #00000014; --solid: ${provider.accent}; --on: #fff;
    --float: 0 0 0 1px var(--edge), 0 2px 6px #00000014, 0 12px 32px #00000029; }
  .layer.dark { --bg: #262626; --fg: #f3f3f3; --soft: #a6a6a6; --hover: #ffffff1a; --edge: #ffffff1f; --solid: ${provider.accentDark}; --on: #fff;
    --float: 0 0 0 1px var(--edge), 0 4px 10px #00000059, 0 20px 56px #000000a6; }
  svg { display: block; flex: none; width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .logo { stroke: none; }
  button { font: inherit; color: inherit; border: 0; padding: 0; cursor: pointer; }
  :focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }

  .bubble { display: flex; align-items: center; gap: 8px; height: 38px; padding: 0 16px 0 11px; border-radius: 19px; font-weight: 600; color: #fff;
    background: ${provider.bubbleGradient}; box-shadow: inset 0 1px 0 #ffffff40, 0 0 0 1px ${provider.bubbleBorder}, ${provider.bubbleShadow};
    animation: pop .16s cubic-bezier(.2, .9, .3, 1.2); transition: transform .15s; }
  .bubble:hover { transform: translateY(-2px); }
  .bubble svg { width: 20px; height: 20px; }

  .pin { z-index: 2147483646; animation: pop .16s ease-out; }
  .pin button { display: block; border-radius: 6px; background: none; transition: transform .15s; }
  .pin button:hover { transform: scale(1.15); }
  .pin svg { width: 22px; height: 22px; }

  .box > .logo { width: 24px; height: 24px; margin-bottom: 6px; }
  .box { display: flex; align-items: flex-end; gap: 10px; width: min(380px, calc(100vw - 16px)); padding: 8px 8px 8px 14px;
    background: var(--bg); border-radius: 26px; box-shadow: var(--float); animation: pop .18s cubic-bezier(.2, .9, .3, 1.1); }
  textarea { flex: 1; min-width: 0; field-sizing: content; min-height: 36px; max-height: 160px; box-sizing: border-box; resize: none;
    padding: 7px 0; border: 0; outline: 0; background: transparent; color: inherit; font-family: inherit; font-size: 15px; line-height: 22px; }
  textarea:focus-visible { outline: 0; }
  .box:has(textarea:focus-visible) { box-shadow: 0 0 0 2px var(--solid), var(--float); }
  textarea::placeholder { color: var(--soft); opacity: 1; }
  .send { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--solid); color: var(--on); transition: transform .15s; }
  .send:hover { transform: scale(1.06); }

  .answer { display: flex; flex-direction: column; overflow: hidden; width: min(400px, calc(100vw - 24px)); background: var(--bg);
    border-radius: 22px; box-shadow: var(--float); transform-origin: 50% 0; animation: open .22s cubic-bezier(.2, .8, .2, 1); }
  .bar { display: flex; align-items: center; gap: 8px; flex: none; padding: 12px 8px 6px 16px; cursor: grab; touch-action: none; user-select: none; }
  .dragging .bar { cursor: grabbing; }
  .bar > .logo { width: 22px; height: 22px; }
  .bar button { display: grid; place-items: center; flex: none; width: 30px; height: 30px; border-radius: 50%; background: transparent; color: var(--soft); }
  .bar button:hover { background: var(--hover); color: var(--fg); }
  .bar button svg { width: 16px; height: 16px; }
  .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; font-size: 15px; }
  .body { flex: 1 1 auto; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: 4px 18px 12px; font-size: 15px; line-height: 1.6;
    overflow-wrap: anywhere; user-select: text; scrollbar-width: thin; outline-offset: -2px; }
  .question { margin: 14px 0 6px; padding-top: 12px; border-top: 1px solid var(--edge); font-weight: 600; white-space: pre-wrap; }
  .turn > :first-child { margin-top: 0; } .turn > :last-child { margin-bottom: 0; }
  .turn p { margin: 0 0 10px; } .turn ul, .turn ol { margin: 0 0 10px; padding-left: 22px; } .turn li { margin: 3px 0; } .turn li p { margin: 0; }
  .turn h1, .turn h2, .turn h3, .turn h4, .turn h5, .turn h6 { margin: 14px 0 6px; font-size: 16px; line-height: 1.4; }
  .turn code { padding: 1px 5px; border-radius: 5px; background: var(--hover); font: 13px/1.5 ui-monospace, Consolas, monospace; }
  .turn pre { margin: 0 0 10px; padding: 12px; overflow: auto; border-radius: 12px; background: var(--hover); font: 13px/1.5 ui-monospace, Consolas, monospace; overflow-wrap: normal; }
  .turn blockquote { margin: 0 0 10px; padding-left: 12px; border-left: 3px solid var(--edge); color: var(--soft); }
  .turn table { display: block; overflow: auto; margin: 0 0 10px; border-collapse: collapse; font-size: 14px; }
  .turn th, .turn td { padding: 5px 10px; border: 1px solid var(--edge); text-align: left; }
  .turn a { color: inherit; text-underline-offset: 3px; }
  .turn hr { border: 0; border-top: 1px solid var(--edge); margin: 12px 0; }
  .turn.writing::after { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--soft); animation: wait 1.1s infinite; }
  .problem { color: var(--soft); } .link { background: none; text-decoration: underline; text-underline-offset: 3px; font-weight: 600; }
  .wait { display: flex; gap: 6px; padding: 8px 0; }
  .wait i { width: 8px; height: 8px; border-radius: 50%; background: var(--soft); animation: wait 1.1s infinite ease-in-out; }
  .wait i:nth-child(2) { animation-delay: .15s; } .wait i:nth-child(3) { animation-delay: .3s; }
  .follow { display: flex; align-items: flex-end; gap: 8px; flex: none; margin: 0 10px 10px; padding: 4px 4px 4px 14px; border-radius: 22px; background: var(--hover); }
  .follow textarea { min-height: 32px; max-height: 96px; padding: 5px 0; }
  .follow .send { width: 32px; height: 32px; }

  .frame { right: 12px; bottom: 12px; display: flex; flex-direction: column; overflow: hidden; width: min(440px, calc(100vw - 24px)); height: min(640px, calc(100vh - 24px));
    background: var(--bg); border-radius: 22px; box-shadow: var(--float); }
  :host(.retired) .layer:not(.notice) { display: none; }
  .notice { right: 24px; bottom: 96px; display: flex; align-items: center; gap: 14px; padding: 8px 8px 8px 18px; border-radius: 24px; background: var(--bg); box-shadow: var(--float); }
  .notice button { height: 34px; padding: 0 16px; border-radius: 17px; background: var(--solid); color: var(--on); font-weight: 600; }
  .frame:not(.shown) { opacity: 0; pointer-events: none; z-index: -1; }
  .frame .bar { cursor: default; }
  iframe { flex: 1; width: 100%; min-height: 0; border: 0; }

  @keyframes open { from { opacity: 0; transform: scale(.94, .5); } }
  @keyframes wait { 0%, 70%, 100% { opacity: .3; } 35% { opacity: 1; } }
  @keyframes pop { from { opacity: 0; transform: translateY(6px) scale(.92); } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } .layer { animation: none !important; transition: none !important; } }
`;
  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = CSS_TEXT;
  root.append(style);
  let onKey = null;
  function guardKeyboard() {
    for (const type of ["keydown", "keypress", "keyup", "paste", "copy", "cut", "beforeinput", "input"]) {
      window.addEventListener(type, (event) => {
        const isEsc = type === "keydown" && event.key === "Escape" && onKey !== null;
        if (event.target !== host && !isEsc) return;
        event.stopImmediatePropagation();
        if (type === "keydown") onKey?.(event);
      }, true);
    }
  }
  const setKeyHandler = (handler) => {
    onKey = handler;
  };
  const isOurs = (target) => target === host;
  function mount(className) {
    if (!host.isConnected) document.documentElement.append(host);
    const layer2 = document.createElement("div");
    layer2.className = `layer ${className} ${isDark() ? "dark" : ""}`;
    root.append(layer2);
    return layer2;
  }
  function watchForUpdate() {
    const timer = setInterval(() => {
      if (chrome.runtime?.id) return;
      clearInterval(timer);
      setKeyHandler(null);
      drawHighlight(null);
      host.classList.add("retired");
      const el = mount("notice");
      el.setAttribute("role", "status");
      el.append("Side Window for AI was updated");
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Reload page";
      button.addEventListener("click", () => location.reload());
      el.append(button);
    }, 1e3);
  }
  function drawHighlight(range) {
    if (!range) {
      CSS.highlights?.delete(provider.highlightAsking);
      return;
    }
    const highlight = new Highlight(range);
    highlight.priority = 1;
    CSS.highlights?.set(provider.highlightAsking, highlight);
  }
  let marked = [];
  function drawMarks(ranges) {
    if (ranges.length === marked.length && ranges.every((range, i) => range === marked[i])) return;
    marked = ranges;
    if (ranges.length) CSS.highlights?.set(provider.highlightMarks, new Highlight(...ranges));
    else CSS.highlights?.delete(provider.highlightMarks);
  }
  function placeNear(layer2, range) {
    const rects = [...range.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
    const inView = rects.filter((r) => r.bottom > 0 && r.top < innerHeight);
    const last = inView.at(-1);
    layer2.style.visibility = last ? "visible" : "hidden";
    if (!last) return false;
    const { offsetWidth: width, offsetHeight: height } = layer2;
    const left = Math.min(Math.max(8, last.right - width / 2), innerWidth - width - 8);
    const top = Math.min(last.bottom + 8, innerHeight - height - 8);
    layer2.style.left = `${left}px`;
    layer2.style.top = `${top}px`;
    return true;
  }
  function keepFocus(input) {
    input.addEventListener("blur", () => queueMicrotask(() => {
      const now = root.activeElement;
      if (input.isConnected && now instanceof HTMLIFrameElement && now.inert) input.focus({ preventScroll: true });
    }));
  }
  function placeBeside(el, range) {
    const rects = [...range.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
    const first = rects[0], last = rects.at(-1);
    if (!first || !last) return;
    const margin = 12, enough = 320;
    const below = innerHeight - margin - (last.bottom + 8), above = first.top - 8 - margin;
    const useBelow = below >= enough || below >= above;
    const room = Math.max(200, useBelow ? below : above);
    el.style.maxHeight = `${Math.min(520, room)}px`;
    if (useBelow) el.style.top = `${Math.max(margin, Math.min(last.bottom + 8, innerHeight - margin - room))}px`;
    else el.style.bottom = `${Math.max(margin, Math.min(innerHeight - first.top + 8, innerHeight - margin - room))}px`;
    el.style.left = `${Math.max(margin, Math.min(last.right - el.offsetWidth / 2, innerWidth - el.offsetWidth - margin))}px`;
  }
  function makeDraggable(el, bar) {
    bar.addEventListener("pointerdown", (down) => {
      if (down.target.closest("button")) return;
      const dx = down.clientX - el.offsetLeft, dy = down.clientY - el.offsetTop;
      bar.setPointerCapture(down.pointerId);
      el.classList.add("dragging");
      const move = (e) => {
        const left = Math.max(0, Math.min(e.clientX - dx, innerWidth - el.offsetWidth));
        const top = Math.max(0, Math.min(e.clientY - dy, innerHeight - 120));
        Object.assign(el.style, { left: `${left}px`, top: `${top}px`, bottom: "auto", maxHeight: `${Math.min(520, innerHeight - top - 12)}px` });
      };
      bar.addEventListener("pointermove", move);
      bar.addEventListener("lostpointercapture", () => {
        bar.removeEventListener("pointermove", move);
        el.classList.remove("dragging");
      }, { once: true });
    });
  }
  const GAP = "[...]";
  const SMALLEST_PIECE = 200;
  const squash$2 = (s) => s.replace(/\s+/g, "");
  function fill(chat, highlight, doubt, assistantName) {
    return [
      `${DOUBT_LABEL} ${doubt}`,
      `It is about this part of a ${assistantName} answer I am reading:
"${highlight}"`,
      ...chat ? [`The chat, for background:

${chat}`] : [],
      "Answer only my doubt from the first line, about the part I highlighted. Keep it short and simple."
    ].join("\n\n");
  }
  function buildPrompt({ messages, index, highlight, doubt, position }, { max, reach }, assistantName = provider.name) {
    const question = doubt.trim() || "Explain this simply.";
    const texts = /* @__PURE__ */ new Map();
    const render = () => {
      const parts = [];
      messages.forEach(({ role }, i) => {
        const text = texts.get(i);
        if (text !== void 0) {
          const who = role === "user" ? "Me" : i === index ? `${assistantName} (the answer I am reading)` : assistantName;
          parts.push(`${who}: ${text}`);
        } else if (parts.at(-1) !== GAP) parts.push(GAP);
      });
      return fill(texts.size ? parts.join("\n\n") : "", highlight, question, assistantName);
    };
    const add = (i, shorten) => {
      const text = messages[i]?.text ?? "";
      texts.set(i, text);
      if (render().length <= max) return true;
      texts.set(i, "");
      const room = max - render().length;
      const short = room >= SMALLEST_PIECE ? shorten(text, room) : "";
      if (short) texts.set(i, short);
      else texts.delete(i);
      return false;
    };
    if (!add(index, (text, room) => trimAnswer(text, highlight, position, room))) return render();
    for (let step = 1; step <= Math.min(reach, messages.length); step++) {
      for (const i of [index - step, index + step]) {
        if (i < 0 || i >= messages.length) continue;
        if (!add(i, (text, room) => `${text.slice(0, room - GAP.length - 1)} ${GAP}`)) return render();
      }
    }
    return render();
  }
  function trimAnswer(answer, highlight, position, room) {
    const paragraphs = answer.split(/\n+/).filter((p) => p.trim());
    const flat = squash$2(answer), quote = squash$2(highlight);
    const guess = position * flat.length;
    let start = -1;
    for (let at = quote ? flat.indexOf(quote) : -1; at !== -1; at = flat.indexOf(quote, at + 1)) {
      if (start === -1 || Math.abs(at - guess) < Math.abs(start - guess)) start = at;
    }
    const end = start === -1 ? guess : start + quote.length;
    if (start === -1) start = guess;
    let offset = 0;
    const ranked = paragraphs.map((text, index) => {
      const from = offset, to = offset += squash$2(text).length;
      return { index, distance: Math.max(0, from - end, start - to) };
    }).sort((a, b) => a.distance - b.distance);
    const kept = /* @__PURE__ */ new Set();
    let best = "";
    for (const { index } of ranked) {
      kept.add(index);
      const text = join(paragraphs, kept);
      if (text.length > room) break;
      best = text;
    }
    return best;
  }
  function join(paragraphs, kept) {
    const parts = [];
    paragraphs.forEach((text, i) => {
      if (kept.has(i)) parts.push(text);
      else if (parts.at(-1) !== GAP) parts.push(GAP);
    });
    return parts.join("\n\n");
  }
  const AROUND = 40;
  const LONG_QUOTE = 60;
  const squash$1 = (s) => s.replace(/\s+/g, "");
  function makeAnchor(range, answer) {
    const before = new Range();
    before.setStart(answer, 0);
    before.setEnd(range.startContainer, range.startOffset);
    const after = new Range();
    after.setStart(range.endContainer, range.endOffset);
    after.setEnd(answer, answer.childNodes.length);
    return {
      quote: squash$1(range.toString()),
      before: squash$1(before.toString()).slice(-AROUND),
      after: squash$1(after.toString()).slice(0, AROUND)
    };
  }
  const isAt = (range, anchor) => range.startContainer.isConnected && !range.collapsed && squash$1(range.toString()) === anchor.quote;
  function findAnchor({ quote, before, after }, answers) {
    if (!quote) return null;
    let best = null;
    let bestScore = -1;
    for (const answer of answers) {
      const text = readText(answer);
      for (let at = text.flat.indexOf(quote); at !== -1; at = text.flat.indexOf(quote, at + 1)) {
        const end2 = at + quote.length;
        let score = 0;
        while (score < before.length && before.at(-1 - score) === text.flat[at - 1 - score]) score++;
        for (let i = 0; i < after.length && after[i] === text.flat[end2 + i]; i++) score++;
        if (score > bestScore) {
          bestScore = score;
          best = { text, at };
        }
      }
    }
    if (!best || quote.length < LONG_QUOTE && bestScore < (before.length + after.length) / 2) return null;
    const range = new Range();
    const start = best.text.place(best.at), end = best.text.place(best.at + quote.length - 1);
    range.setStart(start.node, start.offset);
    range.setEnd(end.node, end.offset + 1);
    return range;
  }
  function readText(el) {
    const pieces = [];
    let flat = "";
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = squash$1(node.data);
      if (!text) continue;
      pieces.push({ node, start: flat.length });
      flat += text;
    }
    const place = (index) => {
      const { node, start } = pieces.findLast((piece) => piece.start <= index);
      let left = index - start;
      let offset = 0;
      while (/\s/.test(node.data[offset]) || left-- > 0) offset++;
      return { node, offset };
    };
    return { flat, place };
  }
  let chatId = null;
  let items = [];
  let changed = true;
  const report = (error) => console.error(`[Side Window for ${provider.name}]`, error);
  function startMarks() {
    new MutationObserver(() => {
      changed = true;
    }).observe(document, { childList: true, subtree: true, characterData: true });
    setInterval(refresh, 700);
    let waiting = false;
    const moveSoon = () => {
      if (waiting || !items.length) return;
      waiting = true;
      requestAnimationFrame(() => {
        waiting = false;
        items.forEach(placePin);
      });
    };
    window.addEventListener("scroll", moveSoon, { capture: true, passive: true });
    window.addEventListener("resize", moveSoon);
    document.addEventListener("click", (event) => {
      if (isOurs(event.target) || !getSelection()?.isCollapsed) return;
      if (event.target.closest?.('a, button, input, textarea, [contenteditable="true"]')) return;
      const { clientX: x, clientY: y } = event;
      const hit = items.find(({ range }) => range && [...range.getClientRects()].some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom));
      if (hit) open(hit);
    });
  }
  function showMarks(id) {
    items.forEach((item) => item.pin?.remove());
    items = [];
    chatId = id;
    drawMarks([]);
    if (!id) return;
    request("getMarks", { provider: provider.id, mainChatId: id }).then((marks) => {
      if (chatId !== id) return;
      const known = new Set(items.map((item) => item.mark.id));
      items.push(...marks.filter((mark) => !known.has(mark.id)).map((mark) => ({ mark, range: null, pin: null })));
      changed = true;
      refresh();
    }).catch(report);
  }
  function nameChat(id) {
    chatId = id;
    items.forEach((item) => saveMark(item.mark));
  }
  function addMark({ range, answerElement }) {
    const anchor = makeAnchor(range, answerElement);
    const same = items.find((item) => item.range?.compareBoundaryPoints(Range.START_TO_START, range) === 0 && item.mark.quote === anchor.quote);
    if (same) return same.mark;
    const mark = { id: crypto.randomUUID(), ...anchor, questions: [] };
    items.push({ mark, range: range.cloneRange(), pin: null });
    return mark;
  }
  function saveMark(mark) {
    refresh();
    if (chatId) request("saveMark", { provider: provider.id, mainChatId: chatId, mark }).catch(report);
  }
  function removeMark(mark) {
    items.find((item) => item.mark === mark)?.pin?.remove();
    items = items.filter((item) => item.mark !== mark);
    drawMarks(items.flatMap((item) => item.range ?? []));
    if (chatId) request("dropMark", { provider: provider.id, mainChatId: chatId, id: mark.id }).catch(report);
  }
  const allQuestions = () => items.flatMap((item) => item.mark.questions).sort((a, b) => a.at - b.at);
  function open({ mark, range }) {
    const selected = range && selectionFrom(range);
    if (selected) openMark(mark, selected);
  }
  function refresh() {
    if (changed) {
      changed = false;
      const lost = items.filter((item) => !item.range || !isAt(item.range, item.mark));
      if (lost.length) {
        const answers = answerBlocks();
        for (const item of lost) item.range = findAnchor(item.mark, answers);
      }
    }
    drawMarks(items.flatMap((item) => item.range ?? []));
    items.forEach(placePin);
  }
  const BLOCKS = "p, pre, ul, ol, table, blockquote, h1, h2, h3, h4, h5, h6";
  const mainSel = () => provider.selectors.mainContainer.join(",");
  function placePin(item) {
    const line = item.range && [...item.range.getClientRects()].find((r) => r.width > 0 && r.height > 0);
    let block = null;
    for (let el = item.range?.startContainer.parentElement ?? null; el && !el.matches(mainSel()); el = el.parentElement) {
      if (el.matches(BLOCKS) || !block) block = el;
    }
    const middle = line ? (line.top + line.bottom) / 2 : -1;
    const seen = line && block && middle > 0 && middle < innerHeight ? document.elementFromPoint(Math.min(line.left + 2, innerWidth - 1), middle) : null;
    const visible = !!seen && (block.contains(seen) || isOurs(seen));
    if (!visible) {
      if (item.pin) item.pin.style.display = "none";
      return;
    }
    if (!item.pin) {
      item.pin = mount("pin");
      const button2 = document.createElement("button");
      button2.type = "button";
      button2.append(createLogoIcon());
      button2.addEventListener("mousedown", (e) => e.preventDefault());
      button2.addEventListener("click", () => open(item));
      item.pin.append(button2);
    }
    const label = `Open your doubt: ${item.mark.questions[0]?.text ?? ""}`;
    const button = item.pin.firstElementChild;
    if (button.title !== label) {
      button.title = label;
      button.setAttribute("aria-label", label);
    }
    Object.assign(item.pin.style, {
      display: "",
      top: `${middle - 11}px`,
      left: `${Math.max(4, block.getBoundingClientRect().left - 30)}px`
    });
  }
  let mainChatId = null;
  let sideChatId = null;
  let layer = null;
  let ready = false;
  let setup = Promise.resolve();
  const listeners = /* @__PURE__ */ new Map();
  function startSideChat() {
    onTabEvent((message) => {
      if (message.event === "sideReady") ready = true;
      if (message.event === "progress") listeners.get(message.progress.id)?.(message.progress);
      if (message.event === "sideChat" && layer && message.id !== mainChatId) {
        sideChatId = message.id;
        saveLink();
      }
    });
    enterChat(chatIdOf(location.pathname));
    let path = location.pathname;
    setInterval(() => {
      if (location.pathname === path) return;
      path = location.pathname;
      const id = chatIdOf(path);
      if (id === mainChatId) return;
      if (!mainChatId && id && layer) {
        mainChatId = id;
        saveLink();
        nameChat(id);
      } else enterChat(id);
    }, 500);
  }
  const saveLink = () => {
    if (mainChatId && sideChatId) {
      void request("saveLink", { provider: provider.id, mainChatId, sideChatId }).catch(console.error);
    }
  };
  function enterChat(id) {
    forgetUnfinished();
    listeners.clear();
    layer?.remove();
    layer = null;
    mainChatId = id;
    sideChatId = null;
    showMarks(id);
    setup = (async () => {
      await request("reset", {});
      const link = id ? await request("getLink", { provider: provider.id, mainChatId: id }) : null;
      if (mainChatId === id) sideChatId ??= link;
    })().catch((error) => console.error(`[Side Window for ${provider.name}]`, error));
  }
  async function prepare() {
    const chat = mainChatId;
    await setup;
    if (layer || chat !== mainChatId) return;
    ready = false;
    const el = mount("frame");
    layer = el;
    const bar = document.createElement("div");
    bar.className = "bar";
    const title = document.createElement("span");
    title.className = "title";
    title.textContent = provider.name;
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", `Hide ${provider.name}`);
    closeBtn.append(createCloseIcon());
    closeBtn.addEventListener("click", () => showFrame(false));
    bar.append(title, closeBtn);
    const frame2 = document.createElement("iframe");
    frame2.name = provider.frameName;
    frame2.title = `${provider.name} side chat`;
    frame2.src = new URL(sideChatPath(location.pathname, sideChatId), location.origin).href;
    el.append(bar, frame2);
    showFrame(false);
  }
  function showFrame(show) {
    layer?.classList.toggle("shown", show);
    const frame2 = layer?.querySelector("iframe");
    if (frame2) frame2.inert = !show;
    layer?.toggleAttribute("inert", !show);
  }
  async function ask(doubt, onProgress) {
    listeners.set(doubt.id, onProgress);
    await prepare();
    await request("ask", doubt);
    setTimeout(() => {
      if (!ready && listeners.has(doubt.id)) {
        onProgress({ kind: "problem", id: doubt.id, text: `${provider.name} is not loading. Check your connection or reload the page.` });
      }
    }, 25e3);
  }
  async function readAgain(questions, wanted, onProgress) {
    const fail = (text) => wanted.forEach((id) => onProgress({ kind: "problem", id, text }));
    try {
      wanted.forEach((id) => listeners.set(id, onProgress));
      await prepare();
      if (!sideChatId) return fail(`This answer could not be found in ${provider.name} any more.`);
      const chat = mainChatId;
      for (let waited = 0; !ready; waited += 100) {
        if (chat !== mainChatId) return;
        if (waited > 25e3) return fail(`${provider.name} is not loading. Check your connection or reload the page.`);
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      await request("read", { questions, wanted });
    } catch (error) {
      console.error(`[Side Window for ${provider.name}]`, error);
      fail("The extension was updated. Reload this page and try again.");
    }
  }
  let bubble = null;
  const views = /* @__PURE__ */ new Map();
  const latest = /* @__PURE__ */ new Map();
  const asked = /* @__PURE__ */ new Set();
  const receive = (progress) => {
    latest.set(progress.id, progress);
    views.get(progress.id)?.(progress);
  };
  function closeAnswer() {
    if (!bubble) return;
    bubble.remove();
    bubble = null;
    views.clear();
    setKeyHandler(null);
    drawHighlight(null);
  }
  function forgetUnfinished() {
    closeAnswer();
    asked.clear();
    for (const [id, progress] of latest) {
      if (progress.kind !== "answer" || !progress.done) latest.delete(id);
    }
  }
  function makeDoubt(selected, question) {
    const about = { ...readChat(selected), highlight: selected.highlight, position: selected.position, doubt: question.text };
    return {
      id: question.id,
      first: buildPrompt(about, FIRST_LIMITS),
      later: question.quote ? buildPrompt(about, LATER_LIMITS) : question.text
    };
  }
  function openAnswer(selected, text) {
    const mark = addMark(selected);
    openBubble(mark, selected, text).askNow(text, selected.highlight);
  }
  function openMark(mark, selected) {
    const { showTurn } = openBubble(mark, selected, mark.questions[0]?.text ?? "");
    mark.questions.forEach((question, i) => showTurn(question, i > 0));
    const missing = mark.questions.map((q) => q.id).filter((id) => !asked.has(id) && latest.get(id)?.kind !== "answer");
    if (missing.length) void readAgain(allQuestions(), missing, receive);
  }
  function makeWaitDots() {
    const wait = document.createElement("div");
    wait.className = "wait";
    wait.setAttribute("role", "status");
    wait.setAttribute("aria-label", "Waiting for the answer");
    wait.append(document.createElement("i"), document.createElement("i"), document.createElement("i"));
    return wait;
  }
  function makeIconButton(cls, label, title, icon) {
    const btn = document.createElement("button");
    btn.className = cls;
    btn.type = "button";
    btn.setAttribute("aria-label", label);
    btn.title = title;
    btn.append(icon);
    return btn;
  }
  function openBubble(mark, selected, title) {
    closeAnswer();
    const el = mount("answer");
    bubble = el;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", `Side Window for ${provider.name}: answer to your doubt`);
    const bar = document.createElement("div");
    bar.className = "bar";
    const titleEl = document.createElement("span");
    titleEl.className = "title";
    titleEl.textContent = title;
    const removeBtn = makeIconButton("remove", "Remove this mark", "Remove this mark", createBinIcon());
    const closeBtn = makeIconButton("close", "Close", "Close (Esc)", createCloseIcon());
    bar.append(createLogoIcon(), titleEl, removeBtn, closeBtn);
    const body = document.createElement("div");
    body.className = "body";
    body.tabIndex = 0;
    body.setAttribute("aria-live", "polite");
    const follow = document.createElement("div");
    follow.className = "follow";
    const input = document.createElement("textarea");
    input.rows = 1;
    input.setAttribute("aria-label", "Ask a follow-up");
    input.placeholder = "Ask a follow-up";
    const sendBtn = makeIconButton("send", "Ask", "Ask (Enter)", createUpIcon());
    follow.append(input, sendBtn);
    el.append(bar, body, follow);
    const showTurn = (question, withHeading) => {
      if (withHeading) {
        const heading = document.createElement("div");
        heading.className = "question";
        heading.textContent = question.text;
        body.append(heading);
      }
      const turn2 = document.createElement("div");
      turn2.className = "turn";
      turn2.append(makeWaitDots());
      body.append(turn2);
      const show = (progress) => {
        if (progress.kind === "answer") {
          turn2.replaceChildren(drawNodes(progress.nodes));
          turn2.classList.toggle("writing", !progress.done);
          return;
        }
        const note = document.createElement("p");
        note.className = "problem";
        note.textContent = progress.text;
        const open2 = document.createElement("button");
        open2.type = "button";
        open2.className = "link";
        open2.textContent = `Show ${provider.name}`;
        open2.addEventListener("click", () => showFrame(true));
        turn2.replaceChildren(note, open2);
      };
      views.set(question.id, show);
      const known = latest.get(question.id);
      if (known && (known.kind === "answer" || asked.has(question.id))) show(known);
    };
    const askNow = (text, highlight) => {
      const quote = highlight?.replace(/\s+/g, "").slice(0, 40);
      const question = { id: crypto.randomUUID(), text, at: Date.now(), ...quote ? { quote } : {} };
      mark.questions.push(question);
      saveMark(mark);
      asked.add(question.id);
      showTurn(question, !quote);
      if (!quote) requestAnimationFrame(() => {
        body.scrollTop = body.scrollHeight;
      });
      ask(makeDoubt(selected, question), receive).catch((error) => {
        console.error(`[Side Window for ${provider.name}]`, error);
        receive({ kind: "problem", id: question.id, text: "The extension was updated. Reload this page and ask again." });
      });
    };
    const followUp = () => {
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      askNow(text);
    };
    sendBtn.addEventListener("click", followUp);
    closeBtn.addEventListener("click", closeAnswer);
    removeBtn.addEventListener("click", () => {
      closeAnswer();
      removeMark(mark);
    });
    setKeyHandler((event) => {
      if (event.isComposing) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeAnswer();
      } else if (event.key === "Enter" && !event.shiftKey && event.composedPath()[0] === input) {
        event.preventDefault();
        followUp();
      }
    });
    makeDraggable(el, bar);
    placeBeside(el, selected.range);
    drawHighlight(selected.range);
    keepFocus(input);
    input.focus({ preventScroll: true });
    return { showTurn, askNow };
  }
  function openAskBox(selected, onClose) {
    closeAnswer();
    const layer2 = mount("box");
    layer2.setAttribute("role", "dialog");
    layer2.setAttribute("aria-label", `Ask Side Window (${provider.name})`);
    const input = document.createElement("textarea");
    input.rows = 1;
    input.setAttribute("aria-label", "Your doubt");
    input.placeholder = `Ask ${provider.name}…`;
    const button = document.createElement("button");
    button.className = "send";
    button.type = "button";
    button.setAttribute("aria-label", "Ask");
    button.title = "Ask (Enter)";
    button.append(createUpIcon());
    layer2.append(createLogoIcon(), input, button);
    drawHighlight(selected.range);
    const move = () => {
      placeNear(layer2, selected.range);
    };
    const resized = new ResizeObserver(move);
    resized.observe(layer2);
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      drawHighlight(null);
      resized.disconnect();
      setKeyHandler(null);
      layer2.remove();
      onClose();
    };
    const submit = () => {
      const question = input.value.trim() || "Explain this simply.";
      close();
      openAnswer(selected, question);
    };
    setKeyHandler((event) => {
      if (event.isComposing) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "Enter" && !event.shiftKey && event.composedPath()[0] !== button) {
        event.preventDefault();
        submit();
      }
    });
    button.addEventListener("click", () => submit());
    move();
    keepFocus(input);
    input.focus({ preventScroll: true });
    return { move, close };
  }
  function startAskButton() {
    let bubble2 = null;
    let current = null;
    let box = null;
    let pointerDown = false;
    let timer = 0;
    const hide = () => {
      bubble2?.remove();
      bubble2 = null;
      current = null;
    };
    const update = () => {
      if (box || pointerDown) return;
      hide();
      const selected = readSelection();
      if (!selected) return;
      current = selected;
      prepare().catch((error) => console.error(`[Side Window for ${provider.name}]`, error));
      bubble2 = mount("");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bubble";
      button.append(createSparkIcon(), "Ask Side Window");
      button.setAttribute("aria-label", `Ask Side Window about this ${provider.name} text`);
      button.addEventListener("mousedown", (e) => e.preventDefault());
      button.addEventListener("click", () => {
        hide();
        box = openAskBox(selected, () => {
          box = null;
        });
      });
      bubble2.append(button);
      placeNear(bubble2, selected.range);
    };
    const updateSoon = () => {
      clearTimeout(timer);
      timer = window.setTimeout(update, 150);
    };
    document.addEventListener("selectionchange", updateSoon);
    window.addEventListener("pointerdown", (e) => {
      if (isOurs(e.target)) return;
      pointerDown = true;
      box?.close();
      hide();
    }, true);
    for (const type of ["pointerup", "pointercancel"]) {
      window.addEventListener(type, () => {
        pointerDown = false;
        updateSoon();
      }, true);
    }
    const move = () => {
      box?.move();
      if (bubble2 && current) placeNear(bubble2, current.range);
    };
    window.addEventListener("scroll", move, { capture: true, passive: true });
    window.addEventListener("resize", move);
  }
  let borrowing = false;
  const frame = () => window.frameElement;
  function stayQuiet() {
    const outer = frame();
    if (!outer) return;
    const sync = () => {
      const quiet = outer.inert && !borrowing;
      if (document.documentElement.inert !== quiet) document.documentElement.inert = quiet;
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(outer, { attributes: true, attributeFilter: ["inert"] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["inert"] });
  }
  async function withFocus(job) {
    const outer = frame();
    if (!outer?.inert) return job();
    const layer2 = outer.parentElement;
    const root2 = outer.getRootNode();
    const previous = root2.activeElement ?? outer.ownerDocument.activeElement;
    borrowing = true;
    layer2?.removeAttribute("inert");
    outer.inert = false;
    document.documentElement.inert = false;
    try {
      return await job();
    } finally {
      borrowing = false;
      outer.inert = true;
      layer2?.setAttribute("inert", "");
      document.documentElement.inert = true;
      previous?.focus({ preventScroll: true });
    }
  }
  const sleep$1 = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const squash = (s) => s.replace(/\s+/g, "");
  function split(text, chunkSize = provider.chunkSize) {
    const parts = [];
    let from = 0;
    while (text.length - from > chunkSize) {
      let to = from + chunkSize;
      while (to > from + 1 && !/^[\x21-\x7e]{2}$/.test(text.slice(to - 1, to + 1))) to--;
      if (to === from + 1) to = from + chunkSize;
      parts.push(text.slice(from, to));
      from = to;
    }
    parts.push(text.slice(from));
    return parts;
  }
  function paste(box, text) {
    const data = new DataTransfer();
    data.setData("text/plain", text);
    return !box.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  }
  async function insert(prompt, attempt) {
    return withFocus(async () => {
      findPromptBox()?.focus({ preventScroll: true });
      await sleep$1(50);
      const box = findPromptBox();
      if (!box) return "no box";
      if (document.activeElement !== box) box.focus({ preventScroll: true });
      const focused = document.activeElement === box;
      let taken = false;
      let way = "paste";
      if (box.isContentEditable && attempt <= 2) {
        for (const [i, part] of split(prompt).entries()) {
          taken = paste(box, part) || taken;
          if (i > 0) continue;
          await sleep$1(50);
          if (!squash(readBox(box))) break;
        }
      } else {
        way = "insert";
        const flat = box.isContentEditable ? prompt.replace(/\s*\n\s*/g, " ") : prompt;
        taken = document.execCommand("insertText", false, flat);
      }
      provider.afterInsert?.(box);
      await sleep$1(50);
      const size = box.getBoundingClientRect();
      return [
        `${box.localName}#${box.id}`,
        `${Math.round(size.width)}x${Math.round(size.height)}`,
        way,
        taken ? "taken" : "ignored",
        focused ? "focused" : "no focus",
        `${readBox(box).length}/${prompt.length}`
      ].join(", ");
    });
  }
  let running = false;
  let again = false;
  async function askWaiting() {
    again = true;
    if (running) return;
    running = true;
    try {
      while (again) {
        again = false;
        for (let doubt = await request("nextDoubt", {}); doubt; doubt = await request("nextDoubt", {})) {
          const follow = await deliver(doubt);
          await request("doubtDone", {});
          await follow?.();
        }
      }
    } finally {
      running = false;
    }
  }
  const problem = (id, text) => request("progress", { kind: "problem", id, text });
  async function deliver(doubt) {
    const started = Date.now();
    let tries = 0;
    let ours = "";
    let detail = "";
    let warned = false;
    const warn = async (text) => {
      if (!warned) {
        warned = true;
        await problem(doubt.id, text);
      }
    };
    while (Date.now() - started < 10 * 6e4) {
      await sleep$1(100);
      const waited = Date.now() - started;
      const box = findPromptBox();
      if (!box || !isReady(box, waited)) {
        if (waited > 2e4) await warn(`${provider.name} needs your attention, for example to log in.`);
        continue;
      }
      const prompt = isChatPath(location.pathname) ? doubt.later : doubt.first;
      const text = squash(readBox(box));
      if (text && (text === ours || text === squash(prompt))) {
        if (isWriting()) continue;
        const before = findQuestion(prompt);
        if (await send(text)) {
          worked = true;
          return () => passAnswer(doubt.id, prompt, before);
        }
        await problem(doubt.id, `${provider.name} did not accept the message.`);
        return void 0;
      }
      if (text) {
        await warn("There is unsent text in the side chat. Clear it and your doubt will be asked.");
      } else if (tries < 4) {
        tries++;
        detail = await insert(prompt, tries);
        const shown = squash(readBox(findPromptBox() ?? box));
        if (shown.length >= squash(prompt).length * 0.9) ours = shown;
        await sleep$1(250);
      } else {
        await problem(doubt.id, `Your doubt could not be typed into ${provider.name}. (${detail})`);
        return void 0;
      }
    }
    return void 0;
  }
  let worked = false;
  function isReady(box, waited) {
    if (worked) return true;
    if (document.readyState === "complete" && waited > 5e3) return true;
    return box.isContentEditable && (!isChatPath(location.pathname) || userMessages().length > 0);
  }
  async function passAnswer(id, prompt, before) {
    const started = Date.now();
    let last = "";
    let changed2 = Date.now();
    let done = false;
    let warned = false;
    while (Date.now() - started < 10 * 6e4) {
      await sleep$1(120);
      const quiet = Date.now() - changed2;
      if (done && (again || quiet > 6e4)) return;
      const question = findQuestion(prompt);
      const nodes = question && question !== before ? answerAfter(question) : [];
      const seen = JSON.stringify(nodes);
      if (!plainText(nodes).trim()) {
        if (!warned && Date.now() - started > (isWriting() ? 12e4 : 25e3)) {
          warned = true;
          const where = !question ? "question not found" : question === before ? "old question" : "question found";
          await problem(id, `The answer could not be read. (${where}, ${describePage()})`);
        }
      } else if (seen !== last) {
        last = seen;
        changed2 = Date.now();
        done = false;
        await request("progress", { kind: "answer", id, nodes, done });
      } else if (!done && quiet > 1200 && !isWriting()) {
        done = true;
        await request("progress", { kind: "answer", id, nodes, done });
      }
    }
  }
  async function send(text) {
    const waiting = () => {
      const box2 = findPromptBox();
      return box2 && squash(readBox(box2)) === text ? box2 : null;
    };
    const leftWithin = async (ms) => {
      for (let t = 0; t < ms; t += 100) {
        await sleep$1(100);
        if (!waiting()) return true;
      }
      return false;
    };
    let button = null;
    for (let i = 0; i < 20 && !button; i++) {
      button = findSendButton();
      if (!button) await sleep$1(100);
    }
    if (button && waiting()) {
      button.click();
      if (await leftWithin(5e3)) return true;
    }
    const box = waiting();
    if (!box) return true;
    box.focus({ preventScroll: true });
    box.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true, cancelable: true }));
    return leftWithin(3e3);
  }
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  async function readAnswers(questions, wanted) {
    const started = Date.now();
    let last = "";
    for (; ; ) {
      const found = findAnswers(questions);
      const answers = wanted.map((id) => ({ id, nodes: found.get(id) ?? [] }));
      const seen = JSON.stringify(answers);
      const complete = answers.every(({ nodes }) => plainText(nodes).trim()) && seen === last && !isWriting();
      if (complete || Date.now() - started > 2e4) {
        await Promise.all(answers.map(({ id, nodes }) => request("progress", plainText(nodes).trim() ? { kind: "answer", id, nodes, done: true } : { kind: "problem", id, text: `This answer could not be found in ${provider.name} any more.` })));
        return;
      }
      last = seen;
      await sleep(250);
    }
  }
  function trackChatId() {
    let last = null;
    setInterval(() => {
      const id = chatIdOf(location.pathname);
      if (!id || id === last) return;
      last = id;
      request("sideChat", { id }).catch(() => {
        last = null;
      });
    }, 400);
  }
  const active = detectedProvider;
  if (active) {
    const report2 = (error) => console.error(`[Side Window for ${active.name}]`, error);
    if (window === window.top) {
      guardKeyboard();
      startAskButton();
      startMarks();
      startSideChat();
      watchForUpdate();
    } else if (window.name === active.frameName) {
      stayQuiet();
      onTabEvent((message) => {
        if (message.event === "doubt") askWaiting().catch(report2);
        if (message.event === "read") readAnswers(message.questions, message.wanted).catch(report2);
      });
      request("sideReady", {}).catch(report2);
      trackChatId();
      askWaiting().catch(report2);
    }
  }
})();

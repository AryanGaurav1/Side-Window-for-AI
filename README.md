<img src="public/icons/128.png" width="72" alt="Side Window for AI icon">

# Side Window for AI (ChatGPT · Claude · Gemini)

Ask about any part of a **ChatGPT**, **Claude**, or **Gemini** answer without losing your place.

One single Chrome extension that **automatically detects** which AI you are using and applies the right layout, selectors, theme color, and storage namespace.

## The problem

You are halfway through a long ChatGPT, Claude, or Gemini answer and have a doubt. You ask it, and the new answer goes to the bottom. Now you have to scroll back up and find your line again.

## The solution

Highlight the confusing part and ask right there. The answer opens in a small bubble beside the text. Your main chat stays where it is.

Free. No API key. Uses your own ChatGPT, Claude, and Gemini logins.

## Supported AI sites (auto-detected)

| AI | Website | Auto Theme | Framing |
| --- | --- | --- | --- |
| **ChatGPT** | [chatgpt.com](https://chatgpt.com) | Indigo | Same-origin iframe (native) |
| **Claude** | [claude.ai](https://claude.ai) | Terracotta | Same-origin iframe (native) |
| **Gemini** | [gemini.google.com](https://gemini.google.com) | Blue | Same-origin iframe (strictly self-only rule) |

No settings or manual switching required — the extension detects `location.hostname` automatically and stays completely inactive on all other websites.

## How to use

### 1. Highlight the text and click Ask Side Window

![Highlighted text with the Ask Side Window button](share/photos/1-highlight-and-click-ask.png)

### 2. Type your doubt and press Enter

Leave it blank and press **Enter** to ask *"Explain this simply."*

![Typing a doubt in Side Window](share/photos/2-type-your-doubt.png)

### 3. Read the answer

Ask a follow-up in the same bubble if you need to. You can also drag the bubble anywhere on screen.

![Reading the answer in a floating bubble](share/photos/3-read-the-answer.png)

### 4. Click the mark to open it again later

A small pin stays in the margin beside the highlighted line, even after reloading the page. Click the trash icon inside the bubble to delete a mark.

![A mark beside the highlighted text](share/photos/4-click-the-mark-to-reopen.png)

## Install

You need Chrome on a computer (version 120+).

1. **[Download side-window-all.zip](https://github.com/AryanGaurav1/side-window-for-ai/raw/main/side-window-all.zip)** and unzip it. *(Or clone this repo — `manifest.json` is at the root too.)*
2. Open `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and choose the unzipped folder (the one with **`manifest.json`** directly inside).
5. Open [chatgpt.com](https://chatgpt.com), [claude.ai](https://claude.ai), or [gemini.google.com](https://gemini.google.com), log in, and reload the page.

![Side Window for AI installed in Chrome](share/photos/0-install-page.png)

Don't delete the unzipped folder. Chrome needs it.

*(If you previously installed the separate ChatGPT, Claude, or Gemini Side Window extensions, disable or remove them so you don't get duplicate buttons.)*

## How auto-detection works

- Chrome only injects the extension on `chatgpt.com`, `claude.ai`, and `gemini.google.com` (`manifest.json`).
- At startup, `src/providers/index.ts` checks `location.hostname` via `detectProviderByHost()` in `src/providers/registry.ts`.
- The matched `ProviderConfig` automatically selects that AI's DOM selectors (`selectors/*.json`), chat URL pattern (including `/u/N/` multi-account paths on Gemini and `/g/.../c/...` on ChatGPT), streaming/editor quirks, theme color, highlight name, and isolated storage key (`<provider>:<chatId>`).
- Clicking the extension toolbar icon shows a status popup with the active AI detected on the current tab.

## Good to know

- Your doubts are sent from your own ChatGPT, Claude, or Gemini account and count towards your message limit.
- They are kept in a separate side chat in your history.
- The first doubt sends the loaded text of the open chat (up to ~40,000 characters) so the reply fits. Later doubts include only nearby messages (up to ~8,000 characters).
- The extension sends doubts and reads replies automatically in your browser. OpenAI's [terms](https://openai.com/policies/terms-of-use/), Anthropic's [terms](https://www.anthropic.com/legal/consumer-terms), and Google's [terms](https://policies.google.com/terms) may restrict automated access, so use it at your own risk.

## Privacy & Permissions

No server, no analytics, and no tracking. Your marks, chat links, and questions stay only in your browser — AI replies are never stored. The extension never reads your passwords, cookies, or login tokens.

| Permission | Why it is used |
| --- | --- |
| `storage` | Saves per-provider chat links, highlight anchors, and the temporary pending question queue |
| `activeTab` | Shows which AI is detected when you click the toolbar popup |
| `declarativeNetRequestWithHostAccess` (`https://gemini.google.com/*` only) | Removes `X-Frame-Options` strictly on same-origin `sub_frame` requests where both initiator and request domain are `gemini.google.com`, because Gemini blocks self-framing with `X-Frame-Options: DENY`. Third-party framing remains blocked |

[Full privacy policy](store/privacy-policy.txt)

## Not working?

- **"Manifest file is missing"?** Choose the folder that has **`manifest.json`** directly inside it.
- **No button?** Reload the AI page and highlight text inside an AI **answer** (not your own prompt or input box).
- **"Needs your attention"?** Click **Show ChatGPT / Claude / Gemini** inside the bubble and log in.
- **Duplicate buttons?** Disable the older separate ChatGPT, Claude, or Gemini Side Window extensions.
- **Anything else?** Reload the page and ask again.

## Development

```bash
npm install
npm test
npm run typecheck
npm run build
```

---

This is an independent project. It is not made or endorsed by OpenAI, Anthropic, or Google.

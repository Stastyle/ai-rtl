const STYLE_ID = 'gemini-rtl-style';

const CSS = `
/* Gemini */
body.rtl-enabled .user-query-text-with-bottom-padding,
body.rtl-enabled .user-query-bubble-with-background,
body.rtl-enabled .user-query-text {
  direction: rtl !important;
  text-align: right !important;
}
body.rtl-enabled model-response,
body.rtl-enabled .response-container,
body.rtl-enabled .markdown,
body.rtl-enabled .model-response-text,
body.rtl-enabled message-content {
  direction: rtl !important;
  text-align: right !important;
}

/* Claude - AI responses */
body.rtl-enabled .font-claude-response,
body.rtl-enabled .font-claude-response-body {
  direction: rtl !important;
  text-align: right !important;
}

/* Claude - user messages */
body.rtl-enabled [data-testid="user-message"],
body.rtl-enabled [data-user-message-bubble="true"] {
  direction: rtl !important;
  text-align: right !important;
}

/* ChatGPT */
body.rtl-enabled [data-message-author-role="user"],
body.rtl-enabled [data-message-author-role="assistant"] {
  direction: rtl !important;
  text-align: right !important;
}
`;

function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  (document.head || document.documentElement).appendChild(style);
}

function applyState(enabled) {
  document.body.classList.toggle('rtl-enabled', enabled);
}

function init() {
  injectStyles();
  chrome.storage.sync.get({ rtlEnabled: false }, ({ rtlEnabled }) => {
    applyState(rtlEnabled);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Re-apply on SPA navigation (URL change without page reload)
let lastUrl = location.href;
new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    injectStyles();
    chrome.storage.sync.get({ rtlEnabled: false }, ({ rtlEnabled }) => {
      applyState(rtlEnabled);
    });
  }
}).observe(document, { subtree: true, childList: true });

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'toggle') {
    applyState(msg.enabled);
  }
});

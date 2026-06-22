# AI RTL

A Chrome extension that aligns AI chat messages to right-to-left (RTL) layout on popular AI chat platforms.

## Supported Platforms

- [Gemini](https://gemini.google.com)
- [Claude](https://claude.ai)
- [ChatGPT](https://chatgpt.com)

## Features

- Toggle RTL layout on/off from the extension popup
- Applies RTL styling to both user messages and AI responses
- Persists your preference across browser sessions
- Works with single-page app navigation (no page reload required)

## Installation

### From source (developer mode)

1. Clone this repository:
   ```bash
   git clone https://github.com/Stastyle/ai-rtl.git
   ```
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked**
5. Select the cloned `ai-rtl` folder

## Usage

1. Click the **AI RTL** extension icon in your browser toolbar
2. Click **Enable RTL** to turn on right-to-left layout
3. Click **Disable RTL** to turn it off
4. If needed - refresh the page.
Your preference is saved automatically and applied across all supported sites.

## Project Structure

```
ai-rtl/
├── manifest.json   # Extension manifest (Manifest V3)
├── content.js      # Injects RTL styles into chat pages
├── popup.html      # Extension popup UI
├── popup.js        # Popup toggle logic
└── README.md
```

## License

MIT

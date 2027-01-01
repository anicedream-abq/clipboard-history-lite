# Clipboard History Lite

A tiny Chrome extension that keeps a **local** clipboard history you can search and re-copy. No tracking, no cloud sync, no accounts.

**Live demo:** https://anicedream-abq.github.io/clipboard-history-lite/popup.html

## Features

- Save the current clipboard with one click (up to 50 clips, duplicates moved to top)
- Search history, re-copy or delete individual clips, clear all
- Everything stored in `localStorage` in your browser only

## Install (developer mode)

1. Download or clone this repository.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the repository folder.
4. Pin the extension and click its icon to open the popup.

## Usage

Copy something, open the popup, and click **Save current clipboard**. Search to filter, **Copy** to reuse a clip.

> Privacy note: clipboard contents can be sensitive. This extension never uploads them, but you should clear history you no longer need.

## Tests

```bash
node test.js
```

## Files

| File | Purpose |
|---|---|
| `manifest.json` | Extension manifest (MV3) |
| `popup.html` | Popup UI |
| `popup.js` | History logic + storage |
| `test.js` | Node tests |

## License

MIT — see [LICENSE](LICENSE).
Built by [A Nice Dream](https://anicedream.org).

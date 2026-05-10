# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Markdown Lens is a Chrome extension (Manifest V3) that automatically renders raw Markdown files (`*.md`, `*.markdown`) opened via `file://` URLs into styled GitHub-themed HTML. All processing is local — no network requests, no data collection.

## Development

There is no build step, bundler, or package manager. The extension is loaded directly as an unpacked extension.

**To test changes:**
1. Go to `chrome://extensions/`, enable Developer mode.
2. Click **Load unpacked** and select the repo root.
3. For local file access, go to extension Details → toggle "Allow access to file URLs" ON.
4. Open any local `.md` file in Chrome to see the rendered result.

After editing source files, click the refresh icon on the extension card in `chrome://extensions/` to reload.

## Architecture

```
manifest.json     — Extension config: MV3, content_scripts on file://*.md
marked.min.js     — Vendored Marked.js (GFM parser, ~40KB minified)
content.js        — Content script that reads raw markdown, parses it, and injects styled HTML
styles.css        — GitHub Dark Dimmed theme CSS (~23KB)
```

**Flow:** When Chrome opens a matching `.md`/`.markdown` file, it injects `marked.min.js` then `content.js` at `document_end`. The content script:
1. Guards against double-render via a container ID check.
2. Captures `document.body.textContent` (the raw markdown).
3. Clears the page and creates a `.markdown-body` container.
4. Configures Marked with GFM, breaks, and header IDs enabled.
5. Parses the raw text into HTML and injects it.

`styles.css` provides the full GitHub Dark Dimmed theme styling — it targets `.markdown-body` and all markdown elements within it.

## File support

The manifest currently matches only `file://*/*.md` and `file://*/*.markdown`. To add support for Markdown files served over HTTP, update the `matches` array in `manifest.json` — note that `activeTab` permission may need to change to `scripting` + host permissions for that use case.